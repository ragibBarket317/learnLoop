export function ClaudeSetupSteps() {
  return (
    <ol className="mt-2 flex list-decimal flex-col gap-1.5 rounded-lg bg-muted/60 py-3 pr-3 pl-8 text-sm">
      <li>Claude-এ Settings, তারপর Connectors খোলো, আর “Add custom connector” বেছে নাও।</li>
      <li>কানেক্টর URL টা পেস্ট করো।</li>
      <li>
        Request headers-এ <code>Authorization</code> যোগ করো, ভ্যালু হবে{" "}
        <code>Bearer &lt;তোমার টোকেন&gt;</code>।
      </li>
      <li>চ্যাট শুরু করে বলো: “আমার পরের লেসনটা পড়াও।”</li>
    </ol>
  );
}
