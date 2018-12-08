import React from 'react';
import { getPreviewStylesFromTime } from "../utils/video";
import { connect } from "react-redux";

function MiniPreview({time, hoveringProgressBar})
{
	return (
		<div className="video-mini-preview-wrapper">
			{
				hoveringProgressBar

				?

				<>
					<div
						className="video-mini-preview"
						style={getPreviewStylesFromTime(time.time())}
					/>

					<div className="video-mini-preview-time-display">{time.formattedTime()}</div>
				</>

				:

				null
			}
		</div>
	);
}

MiniPreview = connect(
	state => ({
		time: state.time.real,
		hoveringProgressBar: state.hoveringProgressBar
	})
)(MiniPreview);

export default MiniPreview;