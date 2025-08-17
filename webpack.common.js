 const path = require('path');
 const HtmlWebpackPlugin = require('html-webpack-plugin');

 module.exports = {
   entry: {
     app: './src/index.js',
   },
   module: {
     rules: [
       {
         test: /\.m?js$/,
         exclude: /node_modules/,
         use: {
           loader: 'babel-loader',
         },
       },
       {
         test: /(png|svg|jpg|jpeg|gif|webp|ico)$/i,
         type: 'asset/resource',
       },
       {
         test: /(woff2?|eot|ttf|otf)$/i,
         type: 'asset/resource',
       },
     ],
   },
   plugins: [
     new HtmlWebpackPlugin({
       title: 'Webpack Template',
       template: "./src/main.html"
     }),
   ],
   output: {
     filename: '[name].[contenthash].js',
     path: path.resolve(__dirname, 'dist'),
     assetModuleFilename: 'assets/[hash][ext][query]',
     clean: true,
   },
   resolve: {
     extensions: ['.js'],
   },
 };