import {
  GitBranch,
  User,
  Settings,
  Zap,
  Search,
  Unlock,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* NAV */}
      <nav className="border-b border-gray-100 px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium tracking-tight">engram</span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
              beta
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-6">
              <a
                href="https://app.redorb.tech/docs"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                Docs
              </a>
              <a
                href="https://app.redorb.tech/playground"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                Playground
              </a>
              <a
                href="https://github.com/vk2000st/memengine"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                GitHub
              </a>
            </div>
            <a
              href="https://app.redorb.tech"
              className="text-sm bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors"
            >
              Sign in
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-8 pt-20 pb-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">
            Memory infrastructure · AI agents
          </p>
          <h1 className="text-5xl font-medium tracking-tight leading-tight mb-6">
            Memory for AI agents.
            <br />
            Every decision, visible.
          </h1>
          <p className="text-gray-900 leading-relaxed text-lg mb-4 max-w-[600px]">
            Engram gives your agents long-term memory with a complete audit
            trail — what was stored, what was rejected, and why.
          </p>
          <p className="text-base text-gray-900 mb-10">
            For developers shipping memory-enabled agents in production.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://app.redorb.tech"
              className="text-sm bg-black text-white rounded-lg px-5 py-2.5 hover:bg-gray-800 transition-colors"
            >
              Get started free
            </a>
            <a
              href="https://app.redorb.tech/playground"
              className="text-sm border border-gray-200 text-gray-600 rounded-lg px-5 py-2.5 hover:border-gray-300 hover:text-gray-800 transition-colors"
            >
              Try the playground →
            </a>
          </div>
        </div>
      </section>

      {/* PIPELINE DIAGRAM */}
      <div className="border-t border-gray-100 px-8 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2">
            {["Extract", "Classify", "Deduplicate", "Decide"].map(
              (stage, i) => (
                <div key={stage} className="flex items-center gap-2">
                  <span className="text-xs font-mono text-gray-500 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
                    {stage}
                  </span>
                  {i < 3 && (
                    <span className="text-gray-300 text-sm select-none">→</span>
                  )}
                </div>
              )
            )}
            <span className="ml-3 text-xs text-gray-400">
              · one trace per call · all stages logged
            </span>
          </div>
        </div>
      </div>

      {/* STATUS QUO */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            The status quo
          </p>
          <h2 className="text-3xl font-medium tracking-tight mb-8">
            Most teams pass full context. It doesn&apos;t scale.
          </h2>
          <p className="text-gray-900 leading-relaxed mb-4">
            The easiest way to give an agent memory is to stuff everything into
            the context window — user history, past conversations, prior
            decisions, all of it, every time.
          </p>
          <p className="text-gray-900 leading-relaxed mb-8">
            It works until it doesn&apos;t. Context limits hit, latency climbs,
            costs spike, and the agent starts hallucinating on irrelevant
            details from three sessions ago.
          </p>
          <p className="text-gray-900 leading-relaxed mb-4">
            The next step is usually a vector store. Embeddings, similarity
            search, retrieval pipelines. But now you have a new problem.
          </p>
          <p className="text-gray-900 leading-relaxed mb-8">
            You have no idea what your agent actually retrieved, why it ranked
            those results, or what it silently ignored. Memory becomes a black
            box, and debugging a production incident means guessing.
          </p>
          <p className="text-gray-900 leading-relaxed mb-8">
            The agent said something wrong. You looked at the logs. You could
            see the output — but not what it remembered, what it retrieved, or
            why it chose that response. That&apos;s the state of every memory
            layer available today.
          </p>
          <p className="text-gray-900 leading-relaxed">
            Engram is built differently. Every extraction decision is logged,
            explained, and queryable.
          </p>
        </div>
      </section>

      {/* OBSERVABILITY */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            Observability
          </p>
          <h2 className="text-3xl font-medium tracking-tight mb-6">
            One trace per add() call. Every stage, every reason.
          </h2>
          <p className="text-gray-900 leading-relaxed mb-8">
            Every call to{" "}
            <code className="text-gray-700 text-sm font-mono bg-gray-100 px-1.5 py-0.5 rounded">
              add()
            </code>{" "}
            runs through a four-stage pipeline. Each stage emits a structured
            log entry with its input, output, and a plain-English reason for
            every decision made. You can query any trace by ID, by agent, by
            user, or by time range.
          </p>

          {/* Trace Card */}
          <div className="border border-gray-100 rounded-xl overflow-hidden mb-4">
            {/* Trace header */}
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-gray-500">
                trace_01J8KXMN4P7Q3R9T2V6W
              </span>
              <span className="text-[10px] uppercase tracking-widest text-blue-500 bg-blue-50 border border-blue-100 rounded px-1.5 py-0.5">
                completed
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 bg-gray-100 rounded px-1.5 py-0.5">
                284ms
              </span>
            </div>

            {/* Stage rows */}
            <div className="divide-y divide-gray-100">

              {/* Extract */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-300 text-sm">01</span>
                  <span className="text-sm font-medium text-gray-700">Extract</span>
                  <span className="text-[10px] uppercase tracking-widest text-green-600 bg-green-50 border border-green-100 rounded px-1.5 py-0.5 ml-auto">
                    3 items
                  </span>
                </div>
                <p className="text-sm text-gray-900 ml-8 mb-1.5">
                  Identified 3 candidate memories from the conversation turn.
                </p>
                <p className="text-xs text-gray-600 ml-8">
                  <span className="font-medium text-gray-700">Why:</span> Turn
                  contained a preference statement, a biographical fact, and a
                  stated goal — all durable, agent-relevant signals.
                </p>
              </div>

              {/* Classify */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-300 text-sm">02</span>
                  <span className="text-sm font-medium text-gray-700">Classify</span>
                  <span className="text-[10px] uppercase tracking-widest text-green-600 bg-green-50 border border-green-100 rounded px-1.5 py-0.5 ml-auto">
                    preference · fact · goal
                  </span>
                </div>
                <p className="text-sm text-gray-900 ml-8 mb-1.5">
                  Assigned type labels to each candidate.
                </p>
                <p className="text-xs text-gray-600 ml-8">
                  <span className="font-medium text-gray-700">Why:</span>{" "}
                  Classification routes each item to the correct profile field
                  and controls retrieval priority at search time.
                </p>
              </div>

              {/* Deduplicate */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-300 text-sm">03</span>
                  <span className="text-sm font-medium text-gray-700">Deduplicate</span>
                  <span className="text-[10px] uppercase tracking-widest text-yellow-600 bg-yellow-50 border border-yellow-100 rounded px-1.5 py-0.5 ml-auto">
                    1 merged
                  </span>
                </div>
                <p className="text-sm text-gray-900 ml-8 mb-1.5">
                  One candidate matched an existing memory at 0.94 cosine similarity.
                </p>
                <p className="text-xs text-gray-600 ml-8">
                  <span className="font-medium text-gray-700">Why:</span>{" "}
                  Merged into the existing entry rather than creating a
                  duplicate. The new phrasing was more specific so it replaced
                  the prior value.
                </p>
              </div>

              {/* Decide */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-300 text-sm">04</span>
                  <span className="text-sm font-medium text-gray-700">Decide</span>
                  <span className="text-[10px] uppercase tracking-widest text-green-600 bg-green-50 border border-green-100 rounded px-1.5 py-0.5 ml-auto">
                    2 stored
                  </span>
                </div>
                <p className="text-sm text-gray-900 ml-8 mb-1.5">
                  2 items written to the user profile. 1 rejected.
                </p>
                <p className="text-xs text-gray-600 ml-8">
                  <span className="font-medium text-gray-700">Why:</span>{" "}
                  Preference and goal passed relevance threshold. The
                  biographical detail was flagged as ephemeral — valid today,
                  likely stale in a week.
                </p>
              </div>

              {/* Rejected */}
              <div className="px-5 py-4 bg-gray-50">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-300 text-sm">—</span>
                  <span className="text-sm font-medium text-gray-400 line-through">
                    Also considered
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-gray-500 bg-gray-100 rounded px-1.5 py-0.5 ml-auto">
                    rejected
                  </span>
                </div>
                <p className="text-sm text-gray-400 ml-8 line-through mb-1.5">
                  &ldquo;User mentioned they are currently in San Francisco.&rdquo;
                </p>
                <p className="text-xs text-gray-600 ml-8">
                  <span className="font-medium text-gray-700">Why:</span> Location tagged as
                  transient. Storing it would pollute future search results
                  with stale context. Discarded with reason logged.
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-900 leading-relaxed">
            Every trace is stored indefinitely and queryable via the dashboard
            or API. Filter by agent, user, stage outcome, or rejection reason.
          </p>
        </div>
      </section>

      {/* INTEGRATION */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            Integration
          </p>
          <h2 className="text-3xl font-medium tracking-tight mb-6">
            Three calls. Works with any LLM.
          </h2>

          {/* Code block */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl font-mono text-sm p-5 mb-8 overflow-x-auto">
            <div className="space-y-1">
              <div>
                <span className="text-gray-400"># Before the conversation starts</span>
              </div>
              <div>
                <span className="text-gray-600">profile</span>
                <span className="text-gray-700"> = </span>
                <span className="text-gray-600">engram</span>
                <span className="text-gray-700">.</span>
                <span className="text-gray-900">get_profile</span>
                <span className="text-gray-700">(</span>
                <span className="text-gray-600">user_id</span>
                <span className="text-gray-700">=</span>
                <span className="text-green-700">&quot;user_abc&quot;</span>
                <span className="text-gray-700">)</span>
              </div>
              <div className="pt-3">
                <span className="text-gray-400"># Before each reply</span>
              </div>
              <div>
                <span className="text-gray-600">memories</span>
                <span className="text-gray-700"> = </span>
                <span className="text-gray-600">engram</span>
                <span className="text-gray-700">.</span>
                <span className="text-gray-900">search</span>
                <span className="text-gray-700">(</span>
                <span className="text-gray-600">query</span>
                <span className="text-gray-700">=</span>
                <span className="text-gray-600">user_message</span>
                <span className="text-gray-700">, </span>
                <span className="text-gray-600">user_id</span>
                <span className="text-gray-700">=</span>
                <span className="text-green-700">&quot;user_abc&quot;</span>
                <span className="text-gray-700">)</span>
              </div>
              <div className="pt-3">
                <span className="text-gray-400"># After each turn — async, non-blocking</span>
              </div>
              <div>
                <span className="text-gray-600">trace</span>
                <span className="text-gray-700"> = </span>
                <span className="text-gray-600">engram</span>
                <span className="text-gray-700">.</span>
                <span className="text-gray-900">add</span>
                <span className="text-gray-700">(</span>
                <span className="text-gray-600">turn</span>
                <span className="text-gray-700">=</span>
                <span className="text-gray-600">conversation_turn</span>
                <span className="text-gray-700">, </span>
                <span className="text-gray-600">user_id</span>
                <span className="text-gray-700">=</span>
                <span className="text-green-700">&quot;user_abc&quot;</span>
                <span className="text-gray-700">)</span>
              </div>
              <div>
                <span className="text-gray-400"># returns trace_id in 284ms, pipeline runs async</span>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="text-xs uppercase tracking-widest text-gray-400 pt-0.5 w-16 shrink-0">
                Step 1
              </span>
              <div>
                <p className="text-base font-medium text-gray-700 mb-1">Create an agent</p>
                <p className="text-base text-gray-900 leading-relaxed">
                  Instantiate an Engram client with your API key and agent ID.
                  Agent-level instructions let you tune extraction behavior per
                  agent without touching shared memory.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-xs uppercase tracking-widest text-gray-400 pt-0.5 w-16 shrink-0">
                Step 2
              </span>
              <div>
                <p className="text-base font-medium text-gray-700 mb-1">
                  Add memory after each turn{" "}
                  <span className="text-gray-500 font-normal">284ms return</span>
                </p>
                <p className="text-base text-gray-900 leading-relaxed">
                  Pass the raw conversation turn to{" "}
                  <code className="text-sm bg-gray-100 px-1 py-0.5 rounded font-mono text-gray-700">
                    add()
                  </code>
                  . It returns a trace ID immediately. The extraction pipeline
                  runs asynchronously — your agent isn&apos;t blocked.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-xs uppercase tracking-widest text-gray-400 pt-0.5 w-16 shrink-0">
                Step 3
              </span>
              <div>
                <p className="text-base font-medium text-gray-700 mb-1">
                  Search before each reply{" "}
                  <span className="text-gray-500 font-normal">127ms p50</span>
                </p>
                <p className="text-base text-gray-900 leading-relaxed">
                  Semantic search over the user&apos;s profile returns ranked,
                  typed memory objects. Inject them into your system prompt or
                  pass them as context — the format is yours to choose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            What you get
          </p>
          <h2 className="text-3xl font-medium tracking-tight mb-8">
            Built for the developer who needs to trust the system.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(
              [
                {
                  icon: GitBranch,
                  title: "Pipeline traces",
                  body: "Every add() call produces a full trace. Every stage logged, every decision explained. Query by trace ID, user, or time range.",
                },
                {
                  icon: User,
                  title: "User profiles",
                  body: "Structured, typed profiles per user. Preferences, facts, goals — each in its own field, updated and versioned automatically.",
                },
                {
                  icon: Settings,
                  title: "Per-agent instructions",
                  body: "Tell each agent what to remember and what to ignore. Instructions travel with the agent, not the user.",
                },
                {
                  icon: Zap,
                  title: "Async by default",
                  body: "add() returns in under 300ms. The extraction pipeline is non-blocking. Your agent never waits on memory.",
                },
                {
                  icon: Search,
                  title: "Fast semantic search",
                  body: "127ms p50 search latency. Approximate nearest-neighbor with typed filters — retrieve by memory class, not just similarity.",
                },
                {
                  icon: Unlock,
                  title: "Open source, MIT",
                  body: "The full extraction pipeline is open source. Audit it, fork it, self-host it. No lock-in.",
                },
              ] as { icon: React.ComponentType<{ size: number; className: string }>; title: string; body: string }[]
            ).map(({ icon: Icon, title, body }) => (
              <div key={title} className="border border-gray-100 rounded-xl p-5">
                <Icon size={20} className="text-gray-400 mb-3" />
                <p className="text-sm font-medium text-gray-700 mb-2">{title}</p>
                <p className="text-sm text-gray-900 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            Early access
          </p>
          <h2 className="text-3xl font-medium tracking-tight mb-6">
            In use. In beta.
          </h2>
          <p className="text-gray-900 leading-relaxed mb-4">
            Engram is in active use by early teams building memory-enabled
            agents in production. The API is stable for the core
            get_profile / search / add surface. We&apos;re adding features
            based on real usage.
          </p>
          <p className="text-gray-900 leading-relaxed mb-10">
            We&apos;re keeping early access small on purpose. If you&apos;re
            shipping agents today and need memory you can trust, we&apos;d like
            to work with you directly.
          </p>
          <div className="grid grid-cols-3 gap-6">
            {[
              { stat: "127ms", label: "p50 search latency" },
              { stat: "284ms", label: "add() response time" },
              { stat: "3", label: "API calls to integrate" },
            ].map((item) => (
              <div key={item.stat}>
                <p className="text-2xl font-medium tracking-tight text-gray-900 mb-1">
                  {item.stat}
                </p>
                <p className="text-xs text-gray-500 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            Access
          </p>
          <h2 className="text-3xl font-medium tracking-tight mb-4">
            Self-host or managed. Free either way, for now.
          </h2>
          <p className="text-gray-900 leading-relaxed mb-8">
            No trial periods, no credit card required. Pricing will be
            announced before anything changes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Self-hosted */}
            <div className="border border-gray-100 rounded-xl p-6">
              <p className="text-sm font-medium text-gray-700 mb-1">Self-hosted</p>
              <p className="text-2xl font-medium tracking-tight mb-1">Free forever</p>
              <p className="text-sm text-gray-500 mb-6">Run it on your own infra</p>
              <ul className="space-y-2.5">
                {[
                  "Full pipeline source code, MIT licensed",
                  "Unlimited agents and users",
                  "Bring your own vector store",
                  "No data leaves your infrastructure",
                  "Community support via GitHub",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-base text-gray-900">
                    <span className="text-gray-300 shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Managed */}
            <div className="border border-gray-100 rounded-xl p-6">
              <p className="text-sm font-medium text-gray-700 mb-1">Managed</p>
              <p className="text-2xl font-medium tracking-tight mb-1">Free during beta</p>
              <p className="text-sm text-gray-500 mb-6">Hosted at app.redorb.tech</p>
              <ul className="space-y-2.5">
                {[
                  "Hosted extraction pipeline",
                  "Dashboard with trace viewer",
                  "Semantic search API",
                  "Early access to new features",
                  "Direct support from the team",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-base text-gray-900">
                    <span className="text-gray-300 shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-medium tracking-tight mb-4">
            Start building.
          </h2>
          <p className="text-gray-900 leading-relaxed mb-8 max-w-[520px] mx-auto">
            Get an API key, wire up three calls, and have observable memory in
            your agent before the end of the day.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://app.redorb.tech"
              className="text-sm bg-black text-white rounded-lg px-5 py-2.5 hover:bg-gray-800 transition-colors"
            >
              Get started free
            </a>
            <a
              href="https://app.redorb.tech/playground"
              className="text-sm border border-gray-200 text-gray-600 rounded-lg px-5 py-2.5 hover:border-gray-300 hover:text-gray-800 transition-colors"
            >
              Try the playground →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 px-8 py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://app.redorb.tech/docs"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              docs
            </a>
            <a
              href="https://github.com/vk2000st/memengine"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              github
            </a>
            <a
              href="https://app.redorb.tech/playground"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              playground
            </a>
            <a
              href="#"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              changelog
            </a>
          </div>
          <p className="text-xs text-gray-400">
            open source · MIT license · redorb.tech
          </p>
        </div>
      </footer>
    </div>
  );
}
