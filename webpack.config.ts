import path from "path";
import webpack from "webpack";

import type { Configuration as DevServerConfiguration } from "webpack-dev-server";
import { buildWebpack } from "./config/build/buildWebpack";
import { BuildPath, BuildMode } from "./config/build/types/types";

interface EnvVariablesProps {
  mode: BuildMode;
  port: number;
}

export default (env: EnvVariablesProps) => {
  const paths: BuildPath = {
    output: path.resolve(__dirname, "build"),
    html: path.resolve(__dirname, "public", "index.html"),
    entry: path.resolve(__dirname, "src", "index.tsx"),
    src: path.resolve(__dirname, "src"),
  };

  const config: webpack.Configuration = buildWebpack({
    port: env.port ?? 8000,
    mode: env.mode ?? "development",
    paths,
  });

  return config;
};
