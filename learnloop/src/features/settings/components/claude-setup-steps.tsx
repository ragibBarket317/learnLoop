export function ClaudeSetupSteps() {
  return (
    <ol className="mt-2 flex list-decimal flex-col gap-1.5 rounded-lg bg-muted/60 py-3 pr-3 pl-8 text-sm">
      <li>In Claude, open Settings, then Connectors, and choose “Add custom connector”.</li>
      <li>Paste the connector URL.</li>
      <li>
        Under Request headers, add <code>Authorization</code> with the value{" "}
        <code>Bearer &lt;your token&gt;</code>.
      </li>
      <li>Start a chat and say: “Teach me my next lesson.”</li>
    </ol>
  );
}
