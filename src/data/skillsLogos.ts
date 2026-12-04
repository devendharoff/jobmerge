export type SkillCategory = "Web development" | "App development" | "Video editing" | "AI tools";

export type SkillLogo = {
  name: string;
  category: SkillCategory;
  icon: string;
  portfolioUse: string;
  homepage: string;
};

/**
 * Icon identifiers use the Iconify naming convention.
 * Render them with @iconify/react or request the SVG from:
 * https://api.iconify.design/{icon}.svg
 */
export const skillLogos: SkillLogo[] = [
  // Web development — 20
  { name: "JavaScript", category: "Web development", icon: "simple-icons:javascript", portfolioUse: "Frontend behavior and browser applications", homepage: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "TypeScript", category: "Web development", icon: "simple-icons:typescript", portfolioUse: "Typed frontend and backend applications", homepage: "https://www.typescriptlang.org/" },
  { name: "HTML5", category: "Web development", icon: "simple-icons:html5", portfolioUse: "Semantic page structure", homepage: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS3", category: "Web development", icon: "simple-icons:css3", portfolioUse: "Layout, responsive design, and animation", homepage: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { name: "React", category: "Web development", icon: "simple-icons:react", portfolioUse: "Component-based user interfaces", homepage: "https://react.dev/" },
  { name: "Next.js", category: "Web development", icon: "simple-icons:nextdotjs", portfolioUse: "Production React sites and full-stack web apps", homepage: "https://nextjs.org/" },
  { name: "Vue.js", category: "Web development", icon: "simple-icons:vuedotjs", portfolioUse: "Progressive web interfaces", homepage: "https://vuejs.org/" },
  { name: "Angular", category: "Web development", icon: "simple-icons:angular", portfolioUse: "Structured enterprise web applications", homepage: "https://angular.dev/" },
  { name: "Svelte", category: "Web development", icon: "simple-icons:svelte", portfolioUse: "Compiler-based lightweight interfaces", homepage: "https://svelte.dev/" },
  { name: "Node.js", category: "Web development", icon: "simple-icons:nodedotjs", portfolioUse: "JavaScript servers and tooling", homepage: "https://nodejs.org/" },
  { name: "Express", category: "Web development", icon: "simple-icons:express", portfolioUse: "Minimal Node.js APIs", homepage: "https://expressjs.com/" },
  { name: "Tailwind CSS", category: "Web development", icon: "simple-icons:tailwindcss", portfolioUse: "Utility-first styling systems", homepage: "https://tailwindcss.com/" },
  { name: "Vite", category: "Web development", icon: "simple-icons:vite", portfolioUse: "Fast modern frontend builds", homepage: "https://vite.dev/" },
  { name: "GraphQL", category: "Web development", icon: "simple-icons:graphql", portfolioUse: "Typed API query layers", homepage: "https://graphql.org/" },
  { name: "PostgreSQL", category: "Web development", icon: "simple-icons:postgresql", portfolioUse: "Relational application data", homepage: "https://www.postgresql.org/" },
  { name: "MongoDB", category: "Web development", icon: "simple-icons:mongodb", portfolioUse: "Document-oriented application data", homepage: "https://www.mongodb.com/" },
  { name: "Prisma", category: "Web development", icon: "simple-icons:prisma", portfolioUse: "Type-safe database access", homepage: "https://www.prisma.io/" },
  { name: "Git", category: "Web development", icon: "simple-icons:git", portfolioUse: "Version control", homepage: "https://git-scm.com/" },
  { name: "GitHub", category: "Web development", icon: "simple-icons:github", portfolioUse: "Source hosting, collaboration, and project proof", homepage: "https://github.com/" },
  { name: "Docker", category: "Web development", icon: "simple-icons:docker", portfolioUse: "Reproducible development and deployment", homepage: "https://www.docker.com/" },

  // App development — 15
  { name: "React Native", category: "App development", icon: "simple-icons:reactnative", portfolioUse: "Cross-platform native applications", homepage: "https://reactnative.dev/" },
  { name: "Flutter", category: "App development", icon: "simple-icons:flutter", portfolioUse: "Cross-platform mobile interfaces", homepage: "https://flutter.dev/" },
  { name: "Dart", category: "App development", icon: "simple-icons:dart", portfolioUse: "Flutter application language", homepage: "https://dart.dev/" },
  { name: "Kotlin", category: "App development", icon: "simple-icons:kotlin", portfolioUse: "Modern Android development", homepage: "https://kotlinlang.org/" },
  { name: "Swift", category: "App development", icon: "simple-icons:swift", portfolioUse: "Native Apple-platform development", homepage: "https://www.swift.org/" },
  { name: "Android", category: "App development", icon: "simple-icons:android", portfolioUse: "Android platform work", homepage: "https://developer.android.com/" },
  { name: "Android Studio", category: "App development", icon: "simple-icons:androidstudio", portfolioUse: "Android IDE and tooling", homepage: "https://developer.android.com/studio" },
  { name: "Apple", category: "App development", icon: "simple-icons:apple", portfolioUse: "iOS and Apple-platform projects", homepage: "https://developer.apple.com/" },
  { name: "Expo", category: "App development", icon: "simple-icons:expo", portfolioUse: "React Native development workflow", homepage: "https://expo.dev/" },
  { name: "Firebase", category: "App development", icon: "simple-icons:firebase", portfolioUse: "Authentication, data, storage, and notifications", homepage: "https://firebase.google.com/" },
  { name: "Supabase", category: "App development", icon: "simple-icons:supabase", portfolioUse: "Backend services with PostgreSQL", homepage: "https://supabase.com/" },
  { name: "Ionic", category: "App development", icon: "simple-icons:ionic", portfolioUse: "Web-technology hybrid applications", homepage: "https://ionicframework.com/" },
  { name: "Xcode", category: "App development", icon: "simple-icons:xcode", portfolioUse: "Apple-platform build and testing workflow", homepage: "https://developer.apple.com/xcode/" },
  { name: "Jetpack Compose", category: "App development", icon: "simple-icons:jetpackcompose", portfolioUse: "Declarative Android UI", homepage: "https://developer.android.com/compose" },
  { name: "Google Play", category: "App development", icon: "simple-icons:googleplay", portfolioUse: "Android app publishing", homepage: "https://play.google.com/console/about/" },

  // Video editing and motion — 13
  { name: "Adobe Premiere Pro", category: "Video editing", icon: "simple-icons:adobepremierepro", portfolioUse: "Professional timeline editing", homepage: "https://www.adobe.com/products/premiere.html" },
  { name: "Adobe After Effects", category: "Video editing", icon: "simple-icons:adobeaftereffects", portfolioUse: "Motion graphics and visual effects", homepage: "https://www.adobe.com/products/aftereffects.html" },
  { name: "DaVinci Resolve", category: "Video editing", icon: "simple-icons:davinciresolve", portfolioUse: "Editing, color, audio, and finishing", homepage: "https://www.blackmagicdesign.com/products/davinciresolve" },
  { name: "Final Cut Pro", category: "Video editing", icon: "simple-icons:finalcutpro", portfolioUse: "Apple-platform professional editing", homepage: "https://www.apple.com/final-cut-pro/" },
  { name: "CapCut", category: "Video editing", icon: "simple-icons:capcut", portfolioUse: "Fast social and short-form editing", homepage: "https://www.capcut.com/" },
  { name: "Wondershare Filmora", category: "Video editing", icon: "simple-icons:wondersharefilmora", portfolioUse: "Accessible desktop video editing", homepage: "https://filmora.wondershare.com/" },
  { name: "Blender", category: "Video editing", icon: "simple-icons:blender", portfolioUse: "3D, compositing, animation, and rendering", homepage: "https://www.blender.org/" },
  { name: "OBS Studio", category: "Video editing", icon: "simple-icons:obsstudio", portfolioUse: "Screen recording and live production", homepage: "https://obsproject.com/" },
  { name: "Adobe Photoshop", category: "Video editing", icon: "simple-icons:adobephotoshop", portfolioUse: "Thumbnails, stills, and image compositing", homepage: "https://www.adobe.com/products/photoshop.html" },
  { name: "Adobe Illustrator", category: "Video editing", icon: "simple-icons:adobeillustrator", portfolioUse: "Vector artwork and title assets", homepage: "https://www.adobe.com/products/illustrator.html" },
  { name: "Canva", category: "Video editing", icon: "simple-icons:canva", portfolioUse: "Quick social graphics and video layouts", homepage: "https://www.canva.com/" },
  { name: "YouTube", category: "Video editing", icon: "simple-icons:youtube", portfolioUse: "Published video portfolio work", homepage: "https://www.youtube.com/" },
  { name: "Vimeo", category: "Video editing", icon: "simple-icons:vimeo", portfolioUse: "Showreels and client video hosting", homepage: "https://vimeo.com/" },

  // AI tools — 12
  { name: "OpenAI", category: "AI tools", icon: "simple-icons:openai", portfolioUse: "LLM, vision, and generative-AI projects", homepage: "https://openai.com/" },
  { name: "ChatGPT", category: "AI tools", icon: "simple-icons:chatgpt", portfolioUse: "AI-assisted research, writing, and prototyping", homepage: "https://chatgpt.com/" },
  { name: "Claude", category: "AI tools", icon: "logos:claude", portfolioUse: "AI reasoning and coding workflows", homepage: "https://www.anthropic.com/claude" },
  { name: "Google Gemini", category: "AI tools", icon: "logos:google-gemini", portfolioUse: "Multimodal AI and Google ecosystem workflows", homepage: "https://gemini.google.com/" },
  { name: "Midjourney", category: "AI tools", icon: "logos:midjourney", portfolioUse: "Concept art and visual ideation", homepage: "https://www.midjourney.com/" },
  { name: "Runway", category: "AI tools", icon: "simple-icons:runway", portfolioUse: "Generative video and creative production", homepage: "https://runwayml.com/" },
  { name: "Hugging Face", category: "AI tools", icon: "simple-icons:huggingface", portfolioUse: "Open models, datasets, and demos", homepage: "https://huggingface.co/" },
  { name: "ElevenLabs", category: "AI tools", icon: "simple-icons:elevenlabs", portfolioUse: "Synthetic voice and narration", homepage: "https://elevenlabs.io/" },
  { name: "Stability AI", category: "AI tools", icon: "logos:stability-ai", portfolioUse: "Generative image and media models", homepage: "https://stability.ai/" },
  { name: "Perplexity", category: "AI tools", icon: "logos:perplexity-icon", portfolioUse: "AI search and research workflows", homepage: "https://www.perplexity.ai/" },
  { name: "GitHub Copilot", category: "AI tools", icon: "simple-icons:githubcopilot", portfolioUse: "AI-assisted software development", homepage: "https://github.com/features/copilot" },
  { name: "Cursor", category: "AI tools", icon: "simple-icons:cursor", portfolioUse: "AI-first code editing", homepage: "https://www.cursor.com/" },
];

export const iconifySvgUrl = (icon: string) =>
  `https://api.iconify.design/${icon}.svg`;

export const iconsByCategory = (category: SkillCategory) =>
  skillLogos.filter((item) => item.category === category);
