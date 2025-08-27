import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ideas from: Voice-to-Code Generator',
  description: '[
  {
    "title": "Code Commandos",
    "one_liner": "Turn any idea into code with a single voice command.",
    "why_now": "Remote work and coding on-the-go are increasing the need for hands-free solutions.",
    "novel_mechanism": "Utilizing advanced speech recognition to create contextual coding commands.",
    "ai_stack": [
      "GPT",
      "RAG",
      "Speech"
    ],
    "edge_use_cases": [
      "Quick prototyping on mobile devices",
      "Creating code snippets for IoT devices"
    ],
    "blue_ocean": true,
    "execution_72h": {
      "mvp_scope": [
        "Voice recognition for commands",
        "Basic coding templates",
        "Integration with popular IDEs"
      ],
      "tools": [
        "Next.js",
        "Firebase",
        "Vercel"
      ],
      "data_bootstrap": [
        "public dataset of code snippets",
        "synthetic dataset via LLMs"
      ],
      "risk": [
        "integration challenges with IDEs",
        "speech recognition accuracy"
      ],
      "mitigation": [
        "focus on a single IDE for MVP",
        "user testing for voice accuracy"
      ]
    },
    "go_to_market": {
      "hooks": [
        "Live demo showing coding speed improvements",
        "Before/after coding task comparison"
      ],
      "channels": [
        "ProductHunt",
        "X",
        "Discord"
      ],
      "pricing": {
        "free": "Limited use",
        "pro": "$9.99/month",
        "business": "$49.99/month for team use"
      }
    },
    "moat": [
      "early user community",
      "integrated with popular coding platforms",
      "continuous improvement of voice recognition"
    ],
    "scores": {
      "novelty": 8,
      "72h_feasibility": 7,
      "revenue_potential": 8,
      "defensibility": 7
    },
    "total_score": 30,
    "reasoning": "Unlike typical voice-to-text tools, this focuses on generating actionable code snippets, making it uniquely valuable."
  }
]',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}