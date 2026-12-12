"use client";

import { useState } from "react";

import { completeLesson, saveLessonNotes, uncompleteLesson } from "../api";
import { findLesson, getToggledLessonChanges, updateLesson } from "../lib/update-lesson";
import type { CompleteLessonResult, Course, LessonFile } from "../types";

/**
 * Keeps the course on screen in sync with the server.
 * Changes show right away and are rolled back if the request fails.
 */
export function useCourse(initialCourse: Course) {
  const [course, setCourse] = useState(initialCourse);
  const [lastInitialCourse, setLastInitialCourse] = useState(initialCourse);

  // When the page gets fresh data from the server, show it.
  if (initialCourse !== lastInitialCourse) {
    setLastInitialCourse(initialCourse);
    setCourse(initialCourse);
  }

  async function toggleLesson(lessonId: string): Promise<CompleteLessonResult | null> {
    const found = findLesson(course, lessonId);
    if (!found) return null;

    const changes = getToggledLessonChanges(found.lesson);
    const courseBefore = course;
    const updatedCourse = updateLesson(course, lessonId, changes);
    // The server starts a draft course when a lesson in it is completed.
    const startsDraft = changes.status === "done" && course.status === "draft";
    setCourse(startsDraft ? { ...updatedCourse, status: "active" } : updatedCourse);

    try {
      if (changes.status === "done") {
        return await completeLesson(lessonId);
      }

      await uncompleteLesson(lessonId);
      return null;
    } catch (error) {
      setCourse(courseBefore);
      throw error;
    }
  }

  async function saveNotes(lessonId: string, notes: string) {
    await saveLessonNotes(lessonId, notes);
    setCourse((current) => updateLesson(current, lessonId, { notes }));
  }

  /** Shows the files the server now has for a lesson, after an upload or delete. */
  function setLessonFiles(lessonId: string, files: LessonFile[]) {
    setCourse((current) => updateLesson(current, lessonId, { files }));
  }

  return { course, toggleLesson, saveNotes, setLessonFiles };
}
