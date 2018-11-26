import React from "react";
import { connect } from "react-redux";
import { pause, play, timeUpdate, durationChange, setBufferedIndex, setBuffered } from "../redux/actions";
import { getBufferedIndex } from "../utils/videoUtils";

class Video extends React.Component
{
	constructor(props)
	{
		super(props);

		this.setVideoRef = element =>
		{
			this.video = element;
		}

		this.handleProgress = event =>
		{
			var {time, setBuffered} = this.props;

			setBuffered(getBufferedIndex(event.currentTarget.buffered, time.time()));
		}

		this.handleTimeUpdate = event =>
		{
			var {timeUpdate, setBuffered, bufferedIndex} = this.props;

			timeUpdate(event.currentTarget.currentTime);

			if (bufferedIndex !== -1)
			{
				setBuffered(event.currentTarget.buffered.end(bufferedIndex));
			}
		}
	}

	componentDidUpdate({sources: prev_sources, playing: prev_playing})
	{
		var {playing, sources, time: {time}} = this.props;
		var {video} = this;

		console.log(prev_playing, playing);

		if (playing !== prev_playing)
		{
			if (playing)
			{
				video.play();
				console.log("Video has begun playing.");
			}
			else
			{
				video.pause();
				console.log("Video has stopped playing.");
			}
		}

		if (sources !== prev_sources)
		{
			video.load();
		}

		if (video.currentTime != time())
		{
			video.currentTime = time();
		}
	}

	render()
	{
		var {play, pause, durationChange, sources, timeUpdate} = this.props;

		return (
			<video
				className="video"
				ref={this.setVideoRef}
				onPlay={play}
				onPause={pause}
				onTimeUpdate={e => {timeUpdate(e.currentTarget.currentTime)}}
				onDurationChange={e => {durationChange(e.currentTarget.duration)}}
				onProgress={this.handleProgress}
			>
				{ sources.map((source, i) => <source key={source.src + i} src={source.src} type={source.type} />) }
			</video>
		);
	}
}

Video = connect(
	(state) => {
		var {sources, playing, time, bufferedIndex} = state;
		return {sources, playing, time, bufferedIndex};
	},
	(dispatch) => ({
		play: () => {dispatch(play())},
		pause: () => {dispatch(pause())},
		timeUpdate: (newTime) => {dispatch(timeUpdate(newTime))},
		durationChange: (newDuration) => {dispatch(durationChange(newDuration))},
		setBufferedIndex: (bufferedIndex) => {dispatch(setBufferedIndex(bufferedIndex))},
		setBuffered: (bufferedAmount) => {dispatch(setBuffered(bufferedAmount))}
	})
)(Video);

export default Video;