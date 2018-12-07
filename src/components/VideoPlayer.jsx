import React from "react";
import Video from "./Video";
import Controls from "./Controls";
import { connect } from "react-redux";
import { setSources, fullscreenEnter, fullscreenExit, attemptFullscreenEnter, attemptFullscreenExit } from "../redux/actions";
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
		
		console.log(props.sources);

		props.setSources(props.sources);
		
		this.attemptedFullscreenEnter = false;
		this.attemptedFullscreenExit = false;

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

		addFullscreenEnterListener(videoWrapper, () => {fullscreenEnter()});
		addFullscreenExitListener(videoWrapper, () => {fullscreenExit()});
	}

	componentDidUpdate({fullscreen: {engaged: oldEngaged}})
	{
		var {videoWrapper} = this;
		var {attemptingEnter, attemptingExit, engaged} = this.props.fullscreen;

		if (attemptingEnter)
		{
			//alert("eyah?");
			if (!this.attemptedFullscreenEnter)
			{
				//alert("requiestinghdjdfhn@!!");
				requestFullScreen(videoWrapper);
				this.attemptedFullscreenEnter = true;
				this.attemptedFullscreenExit = false;
			}
		}
		else if (attemptingExit)
		{
			if (!this.attemptedFullscreenExit)
			{
				exitFullScreen(videoWrapper);
				this.attemptedFullscreenEnter = false;
				this.attemptedFullscreenExit = true;
			}
		}
		
		if (engaged !== oldEngaged)
		{
			this.attemptedFullscreenEnter = false;
			this.attemptedFullscreenExit = false;
		}
	}

	componentWillUnmount()
	{
		removeFullscreenEnterListener(this.videoWrapper, fullscreenEnter);
		removeFullscreenExitListener(this.videoWrapper, fullscreenExit);
	}

	render()
	{	
		return (
			<div className="video-wrapper" ref={this.setVideoWrapperRef} tabIndex="-1">
				<Video ref={(ref) => {console.log(ref)}} />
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
		fullscreenExit: () => {dispatch(fullscreenExit())},
		attemptFullscreenEnter: () => {dispatch(attemptFullscreenEnter())},
		attemptFullscreenExit: () => {dispatch(attemptFullscreenExit())}
	})
)(VideoPlayer);

export default VideoPlayer;