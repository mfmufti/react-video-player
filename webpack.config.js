const path = require("path");
const HTMLWebpackPlugin = require("html-webpack-plugin");
const UglifyJSPlugin = require("uglifyjs-webpack-plugin");
const MiniCSSExtractPlugin = require("mini-css-extract-plugin");
const OptimizeCSSAssetsPlugin = require("optimize-css-assets-webpack-plugin");

module.exports = {
	entry: "src/App.jsx",
	
	output:
	{
		path: path.join(__dirname, "dist"),
		filename: "main.js"
	},

	module:
	{
		rules:
		[
			{
				test: /\.jsx$/,
				loader: "babel-loader",
				presets: ["@babel/preset-env", "@babel/preset-react"]
			},
			{
				test: /\.(sa|sc)ss$/,
				use:
				[
					MiniCSSExtractPlugin.loader,
					"css-loader",
					"sass-loader"
				]
			},
			{
				test: /\.(mp4|ogg|ttf)$/,
				loader: "url-loader",
				options:
				{
					limit: 8192,
					name: "[path][name].[ext]"//,
					//context: "src"
				}
			}
		]
	},

	optimation:
	{
		minimizer:
		[
			new UglifyJSPlugin({
				parallel: true
			}),
			new OptimizeCSSAssetsPlugin({})
		]
	},

	plugins:
	[
		new HTMLWebpackPlugin({
			template: "src/index.html",
			filename: "index.html"
		}),
		new MiniCSSExtractPlugin({
			filename: "styles.css"
		})
	],

	resolve:
	{
		extensions: [".js", ".jsx"]
	},

	devServer:
	{
		port: 7860
	}
}