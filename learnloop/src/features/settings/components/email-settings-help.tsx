export function EmailSettingsHelp() {
  return (
    <ol className="flex list-decimal flex-col gap-1.5 rounded-lg bg-muted/60 py-3 pr-3 pl-8 text-sm">
      <li>
        <a href="https://resend.com" target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">
          resend.com
        </a>
        -এ একটা ফ্রি অ্যাকাউন্ট খোলো।
      </li>
      <li>
        <span className="font-medium">API Keys → Create API Key</span>-এ নতুন key বানাও। Permission{" "}
        <span className="font-medium">Sending access</span> দিলেই চলবে।
      </li>
      <li>
        নিজের ডোমেইন না থাকলে From রাখো <code>LearnLoop &lt;onboarding@resend.dev&gt;</code>। তখন ইমেইল যাবে
        শুধু তোমার Resend অ্যাকাউন্টের ইমেইলে, তাই এখানকার প্রোফাইলেও সেই ইমেইলটাই রাখো।
      </li>
      <li>
        <span className="font-medium">Domains</span>-এ নিজের ডোমেইন ভেরিফাই করলে From-এ সেই ডোমেইনের ঠিকানা দিতে
        পারবে, যেমন <code>LearnLoop &lt;hello@tomar-domain.com&gt;</code>।
      </li>
    </ol>
  );
}
