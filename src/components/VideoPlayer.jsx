import React from "react";
import Video from "./Video";
import { connect } from "react-redux";
import { set_sources } from "./redux/actions";

class VideoPlayer extends React.Component
{
	constructor(props)
	{
		super(props);
		props.set_sources(props.sources);
	}

	componentDidMount()
	{
		this.videoWrapper.focus();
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
	null,
	(dispatch) => ({
		set_sources: (sources) => {dispatch(set_sources(sources))}
	})
);

export default VideoPlayer;