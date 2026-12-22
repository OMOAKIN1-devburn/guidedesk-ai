import { AiChatInline } from '@tensorpass/aiconnect-react';
import Container from '../components/Container';
import { ASSISTANT_SYSTEM, SUGGESTIONS, TOOL_LABELS } from '../lib/assistant';
import { helpTools } from '../lib/helpTools';
import { SIMPLE_SYSTEM } from '../lib/simpleMode';

export default function Assistant() {
  const hasWallet = 'aiwallet' in window || /Android/i.test(navigator.userAgent);
  return (
    <Container className="py-10 lg:py-14">
      <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">AI support assistant</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Ask in plain words. The assistant searches the help articles and answers from them. You can
        also attach a screenshot.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <AiChatInline
            system={hasWallet ? SIMPLE_SYSTEM : ASSISTANT_SYSTEM}
            tools={hasWallet ? undefined : helpTools}
            title="GuideDesk assistant"
            intro="Tell me what is going wrong. If it is stressful, we will go through it step by step."
            placeholder="Describe your problem, or attach a screenshot"
            suggestions={SUGGESTIONS}
            toolLabels={TOOL_LABELS}
            attachments={{}}
            footer="Your messages and pictures go to the AI account you connect. Do not share passwords, codes or card numbers."
            credit
          />
        </div>

        <aside className="space-y-6 text-lg">
          <section>
            <h2 className="text-xl font-extrabold">How connecting works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Add AI Wallet to your browser, or use the TensorPass app on a phone.</li>
              <li>Connect an AI account you already have.</li>
              <li>Approve this site, then ask your question.</li>
            </ol>
            <p className="mt-3 text-muted">
              The answer runs on your own AI account. This site holds no AI key and has no database.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-extrabold">Good to know</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>The articles describe a fictional app called Pathly.</li>
              <li>Use New chat in the assistant to ask something different.</li>
              <li>If the articles do not cover it, the assistant says so.</li>
            </ul>
          </section>
        </aside>
      </div>
    </Container>
  );
}