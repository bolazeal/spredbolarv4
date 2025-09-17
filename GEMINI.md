Spred – Social Video & P2P File Sharing App
Spred is a mobile application built with React Native that combines the power of a video-on-demand social platform with peer-to-peer (P2P) file sharing.
It’s more than just streaming: users can watch, upload, and interact with video content while also sending and receiving files directly from one device to another — without needing a central server. Designed for creators and viewers, Spred combines the entertainment power of streaming with the offline-first efficiency of file sharing. With Spred, you don’t just watch — you earn, share, and build community.

Spred is a next-generation, African-focused video-on-demand and content distribution platform built to give creators complete control over their work while offering viewers a seamless, high-quality streaming experience. Designed for the realities of African connectivity, it integrates social features, decentralized content delivery, and tools for monetization — all in one place.

Spred is a social and technology hybrid: a social streaming platform that doesn’t just depend on centralized infrastructure but also empowers people to share videos peer-to-peer when networks are weak. Very African-internet-friendly.

🎬 Spred VOD Platform
Spred is an African-focused video-on-demand and content distribution platform designed to give creators complete control over their work while providing audiences with seamless streaming experiences.

Key Features
Video on Demand (VOD): Stream videos online with ease.


Peer-to-Peer Sharing: Share videos offline without needing data or Wi-Fi — perfect for communities with limited connectivity.


Upload Your Own Videos: Creators can upload original videos directly to the platform.


Monetization for Creators:


Earn money when users download your videos.


Earn money when your videos are shared offline in the Spred ecosystem.


The more your videos are downloaded and shared, the more revenue you generate.


Seamless Integration: Both streaming and offline sharing happen within a single app experience.


Offline-First Design: Built for environments where data costs are high or internet access is inconsistent.


Monetization Model
Revenue for Creators:
Every download of a creator’s video generates income.


Every offline peer-to-peer share of that video also generates income.


Ecosystem Effect:
The more content circulates in the Spred ecosystem, the more creators earn.


Sharing doesn’t reduce creator income — it multiplies it.


User Experience Flow
Sign Up / Log In: Create a Spred account.


Discover Content: Browse videos uploaded by other creators.


Upload Videos: Publish original videos to the platform.


Stream or Download: Choose to watch videos online or download for offline access.


Share Offline: Use P2P sharing to send videos to friends without data.


Earn: Track earnings from downloads and shares in your dashboard.


User & Social
Secure Authentication – Supabase-powered sign-up, login, and session handling with multi-device support.


Interactive Feed – A dynamic, continuously updating stream of videos, shorts, and live sessions tailored to user preferences.


Real-Time Engagement – Live comments, reactions, reposts, and direct messaging for instant connection between creators and viewers.


Personalized Profiles – Creator and viewer profiles with banners, bios, follower counts, and performance stats.


Content Tagging & Mentions – Tag other creators and use hashtags to boost discoverability.


Content & Streaming
Multi-Format Uploads – Support for short-form clips, full-length videos, and live broadcasts with adaptive bitrate streaming.


P2P Content Distribution – Peer-to-peer video delivery to optimize bandwidth and reduce buffering in low-connectivity regions.


Creator Monetization Tools – Subscription tiers, pay-per-view options, ad revenue share, and tipping.


Content Protection – DRM (Digital Rights Management) and watermarking to prevent unauthorized redistribution.


AI-Powered Recommendations – Personalized feed ranking using viewer behavior, sentiment analysis, and trending patterns.


Community & Governance
Creator Hubs – Themed spaces for communities around genres, industries, or causes.


Spred Spotlight – A rotating showcase of emerging talent and culturally significant works.


Community Voting – Users help surface trending videos through voting and watch-time influence.


Verified Creators Program – Recognition for trusted, high-quality creators to improve discoverability.


Moderation System – AI-assisted content flagging, human review panels, and community moderators.



Media & Design
Responsive & Mobile-First – Optimized for mobile viewing with a fast-loading, offline-friendly interface.


Immersive Video Player – Theater mode, subtitles, and playback speed control.


Theme Customization – Switch between light, dark, or system-based themes.


Localized UX – Multi-language support for African and global audiences.

Tech Stack
Framework: Next.js (App Router)


Language: TypeScript


UI: React, Tailwind CSS, ShadCN UI


Backend: Supabase (Auth, Database, Realtime, Edge Functions)


Streaming: P2P adaptive bitrate delivery


State Management: React Context + React Query with Zod validation



🚀 Getting Started
These instructions will help you get Spred running locally for development and testing.
Prerequisites
Node.js (v18 or later)


Yarn


React Native CLI


Android Studio or Xcode


Installing
Clone the repository:

 git clone https://github.com/your-username/spred.git
cd spred


Install dependencies:

 yarn install


Link dependencies:

 npx pod-install



▶ Running the App
Android
yarn android

iOS
yarn ios


✨ Features
Video-on-Demand Platform – Upload, stream, and discover video content in an interactive social feed.


P2P File Sharing – Share videos (and other files) directly between devices without a central server.


Optimized Video Transfers – Adaptive video streaming and offline-first file sharing.


Social Layer – Follow creators, comment, react, and tag friends.


Cross-Platform – Works seamlessly on both Android and iOS.


In-App Wallet – Manage peer-to-peer transactions, tipping, or paid content access.


User Profiles – Personalized accounts with avatars, bios, and follower stats.



🛠️ Technologies
React Native – Cross-platform mobile framework.


Redux – Predictable state management.


p2p-file-transfer – Library for P2P device-to-device connections.


React Navigation – Routing and navigation.


TypeScript – Typed JavaScript for maintainability.


Custom Video Engine – Optimized for streaming + P2P transfer.

System Architecture
Spred combines a centralized social video platform with a decentralized P2P sharing network.
flowchart TD
    subgraph UserA[📱 User Device A]
        A1[App UI]
        A2[Video Upload / Watch]
        A3[P2P Transfer Engine]
    end

    subgraph UserB[📱 User Device B]
        B1[App UI]
        B2[Video Watch / Receive]
        B3[P2P Transfer Engine]
    end

    subgraph Cloud[☁️ Spred Backend Services]
        C1[Authentication]
        C2[Profiles & Wallets]
        C3[Content Metadata & Feed]
        C4[Streaming / CDN]
    end

    A1 --> C1
    A1 --> C2
    A1 --> C3
    A2 --> C4
    B1 --> C1
    B1 --> C2
    B1 --> C3
    B2 --> C4

    A3 <---> B3
    A3 -.-> C3
    B3 -.-> C3
How it Works
Social Layer (Cloud)


Handles user accounts, profiles, wallets, content metadata, and community feed.


Supports video uploads, centralized streaming, and discovery.


P2P Layer (Device-to-Device)


Allows users to share videos and other files directly, bypassing the server.


Uses Wi-Fi Direct, WebRTC, or Bluetooth depending on availability.


Metadata (file info, user IDs) may sync with the cloud, but actual file transfer happens device-to-device.


This hybrid approach ensures:
Scalability via the cloud for social discovery & monetization.


Resilience in low-bandwidth or offline scenarios via direct sharing.
