 const { merge } = require('webpack-merge');
 const common = require('./webpack.common.js');

 module.exports = merge(common, {
   mode: 'development',
   devtool: 'inline-source-map',
   output: {
     filename: '[name].js',
   },
   devServer: {
     static: './dist',
     open: true,
     hot: true,
     port: 8080,
     historyApiFallback: true,
   },
   module: {
     rules: [
       {
         test: /\.css$/i,
         use: ['style-loader', { loader: 'css-loader', options: { sourceMap: true } }],
       },
     ],
   },
 });