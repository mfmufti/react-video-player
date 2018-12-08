import React from 'react';
import {
	addFullscreenEnterListener,
	addFullscreenExitListener,
	removeFullscreenEnterListener,
	removeFullscreenExitListener,
	requestFullScreen,
	exitFullScreen
} from "../utils/fullscreen";

class Fullscreen extends React.Component
{
	constructor(props)
	{
		super(props);

		this.setDivRef = div =>
		{
			this.div = div;
		}

		this.resetAttempts = () =>
		{
			this.attemptedFullscreenEnter = false;
			this.attemptedFullscreenExit = false;
		}

		this.onFullscreenEnter = () =>
		{
			this.resetAttempts();
			this.realFullscreen = true;
			this.props.onFullscreenEnter();
		}

		this.onFullscreenExit = () =>
		{
			this.resetAttempts();
			this.realFullscreen = false;
			this.props.onFullscreenExit();
		}

		this.realFullscreen = false;
		this.resetAttempts();
	}

	componentDidMount()
	{
		addFullscreenEnterListener(this.div, this.onFullscreenEnter);
		addFullscreenExitListener(this.div, this.onFullscreenExit);
	}

	componentDidUpdate()
	{
		var {div, realFullscreen} = this;
		var {fullscreen} = this.props;
	
		if (fullscreen)
		{
			if (!(realFullscreen || this.attemptedFullscreenEnter))
			{
				requestFullScreen(div);
				this.attemptedFullscreenEnter = true;
				this.attemptedFullscreenExit = false;
			}
		}
		else
		{
			if (realFullscreen && !this.attemptedFullscreenExit)
			{
				exitFullScreen(div);
				this.attemptedFullscreenEnter = false;
				this.attemptedFullscreenExit = true;
			}	
		}
	}

	componentWillUnmount()
	{
		removeFullscreenEnterListener(this.div, this.onFullscreenEnter);
		removeFullscreenExitListener(this.div, this.onFullscreenExit);
	}
	
	render()
	{
		var {fullscreen, onFullscreenEnter, onFullscreenExit, ...otherProps} = this.props;

		return (
			<div {...otherProps} ref={this.setDivRef} />
		)
	}
}

export default Fullscreen;