import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import VideoPlayer from "./components/VideoPlayer";
import video1 from "./videos/mov_bbb.mp4";
import video2 from "./videos/mov_bbb.ogg";
import "./styles/main.scss";

var context = require.context("./videos/", false, /\.jpg$/);
context.keys().forEach(context);

class App extends React.Component
{
	constructor()
	{
		super();
		
		this.sources = {
			sources: [
				{src: video1, type: "video/mp4"},
				{src: video2, type: "video/ogg"}
			],
			previewsBaseName: video1.replace(/\/.*$/, "/") + video1.replace(/.*\/(.*)\..*$/, "$1")
		};

		// this.source = {
		// 	"name": "mov_bbb",
		// 	"src": 
		// }
	}

	render()
	{
		return (
			<Provider store={store}>
				<VideoPlayer sources={this.sources} />
			</Provider>
		);
	}
}

ReactDOM.render(<App />, document.getElementById("main"));