import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
  module: {
    rules: [
        {
            test:/\.css$/i,
            use: ["style-loader", "css-loader", "postcss-loader"],
        },
    ],
  },
  mode: "production",
};