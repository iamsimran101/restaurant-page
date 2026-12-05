import path from "node:path";

export default {
  mode: "development",
  entry: "./src/index.html",
  output: {
    module: true,
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
};
