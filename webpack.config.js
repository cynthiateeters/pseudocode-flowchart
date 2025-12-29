const path = require('path');

const libraryName = 'pseudocodeFlowchart';
const outputFile = 'pseudocode-flowchart.js';

const config = {
  entry: path.resolve(__dirname, 'index.js'),
  devtool: 'source-map',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: outputFile,
    library: libraryName,
    libraryTarget: 'umd',
    umdNamedDefine: true,
    globalObject: "(typeof window !== 'undefined' ? window : this)"
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        loader: 'babel-loader',
        exclude: /node_modules/
      }
    ]
  },
  resolve: {
    modules: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(__dirname, 'src'),
      path.resolve(__dirname, 'src/shared'),
      path.resolve(__dirname, 'src/render'),
      path.resolve(__dirname, 'src/parser')
    ],
    extensions: ['.js', '.json']
  },
  mode: process.env.NODE_ENV || 'development'
};

module.exports = config;
