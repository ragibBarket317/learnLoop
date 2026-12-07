"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getErrorMessage } from "@/lib/api-client";
import { deleteCourse } from "../../api";
import type { Course } from "../../types";

type DeleteCourseDialogProps = {
  course: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DeleteCourseDialog({ course, open, onOpenChange }: DeleteCourseDialogProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);

    try {
      await deleteCourse(course.id);
      toast.success("কোর্স মুছে গেছে। বিদায়, বন্ধু 👋");
      router.push("/courses");
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
      setIsDeleting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{course.title} মুছে ফেলবে? 😱</DialogTitle>
          <DialogDescription>
            এই কোর্সের সব মডিউল, লেসন আর নোট মুছে যাবে। তোমার XP, স্ট্রিক আর ট্রফি থেকে যাবে।
            একবার মুছলে আর ফেরত আনা যাবে না।
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting" : "Yes, delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
