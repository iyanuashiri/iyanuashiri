export const buildNotes = {
  downloadsense: {
    name: 'DownloadSense',
    category: 'Open Source · Security & Privacy',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/iyanuashiri/downloadsense' },
    ],
    sections: [
      {
        heading: 'The Problem & Stakes',
        paragraphs: [
          'Most security tools for everyday users fail in one of two ways: they either run silently in the background with opaque alerts ("Trojan.GenericKD.462819"), or they ask users to upload suspicious files to a cloud scanner — exposing sensitive personal documents, invoices, or bank statements just to check if a download is safe.',
          'DownloadSense was built for non-technical users who need immediate, understandable protection at the exact moment a file lands on their machine, without surrendering their privacy.',
        ],
      },
      {
        heading: 'Key Decisions & Trade-offs',
        bullets: [
          {
            lead: 'Hash-only enrichment over file uploads:',
            rest: 'Instead of transmitting files to external servers, DownloadSense computes the cryptographic hash locally and queries threat-intelligence sources using only that hash. Trade-off: it won\u2019t catch brand-new, zero-day payloads that have never been hashed before, but it guarantees that private user files never leave the device.',
          },
          {
            lead: 'Passive Chrome Manifest V3 extension + local desktop watcher:',
            rest: 'Browser extensions alone have limited visibility once a file hits the OS, and aggressive interceptors break normal browsing workflows. Pairing a passive MV3 extension with a lightweight desktop download watcher keeps the browser fast while catching files reliably on disk.',
          },
          {
            lead: 'Plain-language risk explanations over raw threat scores:',
            rest: 'Telling a regular user that a file scored "4/70 on VirusTotal" forces them to guess what to do next. DownloadSense translates technical signals into clear, plain-language explanations of why a file looks risky and what action to take.',
          },
        ],
      },
      {
        heading: 'Architecture & Constraints',
        bullets: [
          {
            lead: 'Local-first pipeline:',
            rest: 'File hashing and initial inspection happen entirely on the user\u2019s machine to keep latency low and privacy strict.',
          },
          {
            lead: 'Manifest V3 compliance:',
            rest: 'Designed within Chrome\u2019s MV3 service-worker constraints — avoiding persistent background pages and minimizing permissions to only what is strictly necessary to observe downloads.',
          },
          {
            lead: 'Low-friction UX:',
            rest: 'Runs quietly until a meaningful risk signal is detected, avoiding alert fatigue so users actually pay attention when a warning appears.',
          },
        ],
      },
      {
        heading: 'Outcomes & Artifacts',
        bullets: [
          {
            lead: 'Open-source codebase:',
            rest: 'Available on GitHub, structured so other developers can audit the privacy guarantees and extend the enrichment sources.',
          },
          {
            lead: 'Design philosophy:',
            rest: 'Demonstrates a practical pattern for consumer security tools — combining local-first privacy, browser/OS coordination, and human-readable risk communication.',
          },
        ],
      },
    ],
  },
  chaperone: {
    name: 'Chaperone',
    category: 'Open Source · Digital Wellness & Applied AI',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/iyanuashiri/chaperone-project' },
      { label: 'SDMH 2025 Poster Presentation', href: 'https://youtu.be/zB5tg3SSJsc?t=1155' },
    ],
    sections: [
      {
        heading: 'The Problem & Stakes',
        paragraphs: [
          'Most site blockers treat social media like a binary switch: once you hit a timer, they slam the tab shut. In practice, people still need social media for work, networking, and staying informed — so when a blocker gets too rigid, users simply disable or uninstall it.',
          'Research on digital wellbeing (including Verduyn et al.\u2019s active-passive model) points to a sharper distinction: the harm isn\u2019t social media usage itself, it\u2019s passive scrolling — mindless consumption that fuels comparison and anxiety — rather than intentional, active use. Chaperone was built to interrupt passive scrolling without forcing users off the platforms they rely on.',
        ],
      },
      {
        heading: 'Key Decisions & Trade-offs',
        bullets: [
          {
            lead: 'Friction over hard bans:',
            rest: 'Instead of locking users out when a self-set time limit is reached, Chaperone inserts an adaptive "speed bump" — a short, LLM-generated micro-challenge (such as a vocabulary or math puzzle) that the user must complete before continuing. Trade-off: it doesn\u2019t strictly prevent overuse if someone is determined to keep going, but it breaks the autopilot loop and keeps users from uninstalling the tool out of frustration.',
          },
          {
            lead: 'Productive micro-challenges over generic countdown timers:',
            rest: 'A 10-second blank wait screen is easy to zone out through. Generating lightweight vocabulary and logic challenges forces active cognitive engagement while giving the user a small side benefit (learning or mental stimulation) during the pause.',
          },
          {
            lead: 'Cross-browser extension + web companion:',
            rest: 'Built for Chrome and Firefox alongside a web interface so users can configure self-set limits and manage their habits cleanly without being locked into a single browser.',
          },
        ],
      },
      {
        heading: 'Architecture & Constraints',
        bullets: [
          {
            lead: 'Browser-level intervention:',
            rest: 'Runs as a lightweight extension tracking active time on user-selected domains and injecting the challenge overlay only when thresholds are crossed.',
          },
          {
            lead: 'Dynamic challenge generation:',
            rest: 'Uses an LLM backend (Gemini) to generate varied vocabulary and math challenges so the speed bumps don\u2019t become repetitive and muscle-memorized.',
          },
          {
            lead: 'Low-latency UX:',
            rest: 'Challenges need to load instantly when a limit triggers; slow or flaky generation breaks the mindfulness loop and feels like a bug rather than an intentional pause.',
          },
        ],
      },
      {
        heading: 'Outcomes & Artifacts',
        bullets: [
          {
            lead: 'Academic & community validation:',
            rest: 'Presented as a poster ("Advancing Digital Mental Health: A Self-Experiment on Limiting Social Media Use") at the Society for Digital Mental Health 2025 Annual Meeting and submitted as a peer-reviewed paper to UbiComp.',
          },
          {
            lead: 'Open-source codebase:',
            rest: 'Publicly available on GitHub for anyone to inspect, self-host, or extend with new challenge types.',
          },
        ],
      },
    ],
  },
}
