const path = require("path");

const HtmlWebPackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const resolvePkg = require("resolve-pkg");

module.exports = {
  entry: {
    index: ["./src/index.css", "./src/index.js"],
  },
  node: false,
  optimization: {
    minimizer: [new TerserPlugin({ extractComments: false })],
  },
  output: {
    path: path.join(__dirname, "dist"),
    chunkFilename: "chunks/[id].js",
    publicPath: "",
    clean: true,
  },
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    compress: true,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        enforce: "pre",
        use: ["source-map-loader"],
        // Exclude monaco-editor from source-map-loader
        exclude: /node_modules\/monaco-editor/,
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
    ],
  },
  plugins: [
    new HtmlWebPackPlugin({
      title: "Map components Webpack sample",
      template: "./public/index.html",
      filename: "./index.html",
      chunksSortMode: "none",
      inlineSource: ".(css)$",
    }),
    new MiniCssExtractPlugin({
      filename: "[name].[chunkhash].css",
      chunkFilename: "[id].css",
    }),
    // This plugin copies entire directories to the build directory.
    new CopyPlugin({
      patterns: [
        // Grabs the web workers, api files, profiles, and translations we need
        {
          from: resolvePkg("@arcgis/coding-components/dist/cdn/assets"),
          to: path.resolve(__dirname, "dist/assets"),
        },
        {
          from: resolvePkg("@arcgis/core/assets"),
          to: path.resolve(__dirname, "dist/assets"),
        },
        {
          from: resolvePkg("@arcgis/map-components/dist/cdn/assets"),
          to: path.resolve(__dirname, "dist/assets"),
        },
        // Copy the Calcite component assets locally to our build.
        {
          from: resolvePkg("@esri/calcite-components/dist/calcite/assets"),
          to: path.resolve(__dirname, "dist/assets"),
        },
      ],
    }),
  ],
};
