import React from "react";
import Video from "./Video";
import { connect } from "react-redux";
import { setSources, fullscreenEnter, fullscreenExit } from "./redux/actions";
import {
	addFullscreenEnterListener,
	addFullscreenExitListener,
	removeFullscreenEnterListener,
	removeFullscreenExitListener,
	requestFullScreen,
	exitFullScreen
} from "../utilities/fullscreen";

class VideoPlayer extends React.Component
{
	constructor(props)
	{
		super(props);
		
		props.setSources(props.sources);
		
		this.attemptedFullscreen = false;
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
		var {attemptedFullscreen, videoWrapper} = this;

		if (fullscreen)
		{
			if (!attemptedFullscreen)
			{
				requestFullScreen(videoWrapper);
				attemptedFullscreen = true;
			}
		}
		else
		{
			if (attemptedFullscreen)
			{
				exitFullScreen(videoWrapper);
				attemptedFullscreen = false;
			}
		}
	}

	componentWillUnmount()
	{
		removeFullscreenEnterListener(videoWrapper, fullscreenEnter);
		removeFullscreenExitListener(videoWrapper, fullscreenExit);
	}

	setVideoWrapperRef(element)
	{
		this.videoWrapper = element;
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
	VideoPlayer,
	state => ({
		fullscreen: state.fullscreen
	}),
	dispatch => ({
		set_sources: sources => {dispatch(setSources(sources))},
		fullscreenEnter: () => {dispatch(fullscreenEnter())},
		fullscreenExit: () => {dispatch(fullscreenExit())}
	})
);

export default VideoPlayer;