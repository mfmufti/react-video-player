import React from "react";
import Video from "./Video";
import Controls from "./Controls";
import { connect } from "react-redux";
import { setSources, fullscreenEnter, fullscreenExit } from "../redux/actions";
import {
	addFullscreenEnterListener,
	addFullscreenExitListener,
	removeFullscreenEnterListener,
	removeFullscreenExitListener,
	requestFullScreen,
	exitFullScreen
} from "../utils/fullscreen";

class VideoPlayer extends React.Component
{
	constructor(props)
	{
		super(props);
		
		props.setSources(props.sources);
		
		this.attemptedFullscreen = false;

		this.setVideoWrapperRef = element =>
		{
			this.videoWrapper = element;
		}
	}

	componentDidMount()
	{
		 var {videoWrapper} = this;
		 var {fullscreenEnter, fullscreenExit} = this.props;

		videoWrapper.focus();

		addFullscreenEnterListener(videoWrapper, fullscreenEnter);
		addFullscreenExitListener(videoWrapper, fullscreenExit);
	}

	componentDidUpdate()
	{
		var {videoWrapper} = this;

		if (this.props.fullscreen)
		{
			if (!this.attemptedFullscreen)
			{
				requestFullScreen(videoWrapper);
				console.log("REQUESTING!!!");
				this.attemptedFullscreen = true;
			}
		}
		else
		{
			if (this.attemptedFullscreen)
			{
				exitFullScreen(videoWrapper);
				this.attemptedFullscreen = false;
			}
		}
	}

	componentWillUnmount()
	{
		removeFullscreenEnterListener(videoWrapper, fullscreenEnter);
		removeFullscreenExitListener(videoWrapper, fullscreenExit);
	}

	render()
	{	
		return (
			<div className="video-wrapper" ref={this.setVideoWrapperRef} tabIndex="-1">
				<Video />
				<Controls />
			</div>
		);
	}
}

VideoPlayer = connect(
	state => ({
		fullscreen: state.fullscreen
	}),
	dispatch => ({
		setSources: sources => {dispatch(setSources(sources))},
		fullscreenEnter: () => {dispatch(fullscreenEnter())},
		fullscreenExit: () => {dispatch(fullscreenExit())}
	})
)(VideoPlayer);

export default VideoPlayer;