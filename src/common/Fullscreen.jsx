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

		this.attemptedFullscreenEnter = false;
		this.attemptedFullscreenExit = false;
	}

	componentDidMount()
	{
		addFullscreenEnterListener(this.div, this.props.onFullscreenEnter);
		addFullscreenExitListener(this.div, this.props.onFullscreenExit);
	}

	componentDidUpdate({engaged: oldFullscreenEngaged})
	{
		var {div} = this;
		var {attemptFullscreenEnter, attemptFullscreenExit, fullscreenEngaged} = this.props;

		if (attemptFullscreenEnter)
		{
			if (!this.attemptedFullscreenEnter)
			{
				requestFullScreen(div);
				this.attemptedFullscreenEnter = true;
				this.attemptedFullscreenExit = false;
			}
		}
		else if (attemptFullscreenExit)
		{
			if (!this.attemptedFullscreenExit)
			{
				exitFullScreen(div);
				this.attemptedFullscreenEnter = false;
				this.attemptedFullscreenExit = true;
			}
		}
		
		if (fullscreenEngaged !== oldFullscreenEngaged)
		{
			this.attemptedFullscreenEnter = false;
			this.attemptedFullscreenExit = false;
		}
	}

	componentWillUnmount()
	{
		removeFullscreenEnterListener(this.div, this.props.onFullscreenEnter);
		removeFullscreenExitListener(this.div, this.props.onFullscreenExit);
	}
	
	render()
	{
		var {...otherProps} = this.props;

		return (
			<div {...otherProps} ref={this.setDivRef} />
		)
	}
}