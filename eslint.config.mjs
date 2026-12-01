import { config } from "@remotion/eslint-config-flat";

export default [
  {
    ignores: [
      "src/components/remocn/**",
      "src/lib/remocn/**",
      "src/lib/remocn-ui/**",
      "videos/**/components/remotionui/**",
      "build/**",
      "temp/**",
      "public/**",
    ],
  },
  ...config,
];
