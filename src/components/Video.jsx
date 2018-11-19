import React from "react";
import { connect } from "react-redux";
import { pause, play, time_update, duration_change } from "../redux/actions";

class Video extends React.Component
{
	componentDidUpdate({prev_sources})
	{
		var {playing, sources, time} = this.props;
		var {video} = this;

		if (playing)
		{
			video.play();
		}
		else
		{
			video.pause();
		}

		if (sources !== prev_sources)
		{
			video.load();
		}

		video.currentTime = time;
	}

	setVideoRef(element)
	{
		this.video = element;
	}

	render()
	{	
		var {sources, play, pause, time_update, duration_change} = this.props;

		return (
			<video
				className="video"
				ref={this.setVideoRef}
				onPlay={play}
				onPause={pause}
				onTimeUpdate={e => {time_update(e.currentTarget.currentTime)}}
				onDurationChange={e => {duration_change(e.currentTarget.duration)}}
			>
				{ sources.map(source => <source src={source.src} type={source.type} />) }
			</video>
		);
	}
}

Video = connect(Video,
	(state) => {
		var {sources, playing, time} = state;
		return {sources, playing, time};
	},
	(dispatch) => ({
		play: () => {dispatch(play())},
		pause: () => {dispatch(pause())},
		time_update: (new_time) => {dispatch(time_update(new_time))},
		duration_change: (new_duration) => {dispatch(duration_change(new_duration))}
	})
);

export default Video;