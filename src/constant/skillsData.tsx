import React from "react";

import {
  FaGitAlt,
  FaGithub,
  FaJava,
  FaMobileScreenButton,
  FaCode,
  FaDatabase,
  FaServer,
  FaScrewdriverWrench,
  FaAndroid,
} from "react-icons/fa6";

import {
  SiKotlin,
  SiAndroidstudio,
  SiJetpackcompose,
  SiFirebase,
  SiGradle,
  SiSqlite,
  SiPostman,
  SiGoogleplay,
} from "react-icons/si";

import { MdApi } from "react-icons/md";
import { TbBrandKotlin } from "react-icons/tb";

interface LogoProps {
  title: string;
  logoComponent: React.FC;
  color?: string;
}

interface SkillsDataProps {
  title: string;
  data: LogoProps[];
}

export const skillsData: SkillsDataProps[] = [
  {
    title: "Mobile Development",
    data: [
      { title: "Android SDK", logoComponent: FaAndroid, color: "#3DDC84" },
      { title: "Kotlin", logoComponent: SiKotlin, color: "#7F52FF" },
      { title: "Kotlin Multiplatform", logoComponent: TbBrandKotlin, color: "#7F52FF" },
      { title: "Compose Multiplatform", logoComponent: SiJetpackcompose, color: "#4285F4" },
      { title: "Java", logoComponent: FaJava, color: "#007396" },
      { title: "Jetpack Compose", logoComponent: SiJetpackcompose, color: "#4285F4" },
    ],
  },
  {
    title: "Architecture & Patterns",
    data: [
      { title: "MVVM", logoComponent: FaCode, color: "#6366F1" },
      { title: "MVI", logoComponent: FaCode, color: "#8B5CF6" },
      { title: "Clean Architecture", logoComponent: FaCode, color: "#EC4899" },
      { title: "Modular Architecture", logoComponent: FaCode, color: "#F59E0B" },
      { title: "Dependency Injection", logoComponent: FaScrewdriverWrench, color: "#10B981" },
    ],
  },
  {
    title: "DI & Frameworks",
    data: [
      { title: "Hilt", logoComponent: FaScrewdriverWrench, color: "#3DDC84" },
      { title: "Koin", logoComponent: FaScrewdriverWrench, color: "#FF6F00" },
      { title: "Dagger", logoComponent: FaScrewdriverWrench, color: "#00897B" },
    ],
  },
  {
    title: "Database",
    data: [
      { title: "Room Database", logoComponent: FaDatabase, color: "#3DDC84" },
      { title: "SQLDelight", logoComponent: SiSqlite, color: "#003B57" },
      { title: "Realm", logoComponent: FaDatabase, color: "#39477F" },
    ],
  },
  {
    title: "Networking",
    data: [
      { title: "Retrofit", logoComponent: MdApi, color: "#48B983" },
      { title: "Ktor", logoComponent: FaServer, color: "#087CFA" },
      { title: "OkHttp", logoComponent: FaServer, color: "#3E8ED0" },
      { title: "RESTful APIs", logoComponent: MdApi, color: "#61DAFB" },
      { title: "GraphQL", logoComponent: MdApi, color: "#E10098" },
    ],
  },
  {
    title: "Testing",
    data: [
      { title: "JUnit", logoComponent: FaCode, color: "#25A162" },
      { title: "Espresso", logoComponent: FaMobileScreenButton, color: "#3DDC84" },
      { title: "Mockk", logoComponent: FaCode, color: "#7F52FF" },
      { title: "UI Testing", logoComponent: FaMobileScreenButton, color: "#4285F4" },
    ],
  },
  {
    title: "Tools & CI/CD",
    data: [
      { title: "Git", logoComponent: FaGitAlt, color: "#F05032" },
      { title: "GitHub", logoComponent: FaGithub, color: "#d4d4d8" },
      { title: "GitHub Actions", logoComponent: FaGithub, color: "#2088FF" },
      { title: "Jenkins", logoComponent: FaScrewdriverWrench, color: "#D24939" },
      { title: "Gradle", logoComponent: SiGradle, color: "#02303A" },
      { title: "Firebase", logoComponent: SiFirebase, color: "#FFCA28" },
      { title: "Android Studio", logoComponent: SiAndroidstudio, color: "#3DDC84" },
      { title: "Postman", logoComponent: SiPostman, color: "#FF6C37" },
      { title: "Google Play", logoComponent: SiGoogleplay, color: "#414141" },
    ],
  },
  {
    title: "Modern Android",
    data: [
      { title: "Coroutines", logoComponent: FaCode, color: "#7F52FF" },
      { title: "Flow", logoComponent: FaCode, color: "#087CFA" },
      { title: "Navigation Component", logoComponent: FaMobileScreenButton, color: "#4285F4" },
      { title: "Lifecycle", logoComponent: FaMobileScreenButton, color: "#3DDC84" },
      { title: "ViewModel", logoComponent: FaCode, color: "#6366F1" },
      { title: "WorkManager", logoComponent: FaScrewdriverWrench, color: "#10B981" },
    ],
  },
];
