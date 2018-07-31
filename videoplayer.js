(function()
{
	
	var video = document.getElementById("video");
	var videoWrapper = document.getElementById("video-wrapper");
	var play_pause = document.getElementById("video-control-play");
	var timeTotal = document.getElementById("video-time-total");
	var timeCurrent = document.getElementById("video-time-current");
	var progressBar = document.getElementById("video-progress-bar");
	var progressPadding = document.getElementById("video-progress-bar-padding");
	var progressCircle = document.getElementById("video-progress-bar-circle");
	var progressCircleFollow = document.getElementById("video-progress-bar-circle-follow");
	var progressGroup = document.getElementById("video-progress-bar-group");
	var volume = document.getElementById("video-control-volume-high");
	var volumeBar = document.getElementById("video-volume-bar");
	var volumePadding = document.getElementById("video-volume-bar-padding");
	var volumeCircle = document.getElementById("video-volume-bar-circle");
	var volumeCircleFollow = document.getElementById("video-volume-bar-circle-follow");
	var volumeGroup = document.getElementById("video-volume-bar-group");
	var volumeBarWrapper = document.getElementById("video-volume-bar-wrapper");
	var volumeControlsWrapper = document.getElementById("video-volume-controls-wrapper");
	var fullscreen_control = document.getElementById("video-control-go_fullscreen");
	var fullscreen = false;
	
	videoWrapper.requestFullscreen = videoWrapper.requestFullscreen || videoWrapper.webkitRequestFullscreen || videoWrapper.mozRequestFullScreen || videoWrapper.msRequestFullscreen;
	document.exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
	
	video.addEventListener("play", function()
	{
		play_pause.id = "video-control-pause";
		playing = true;	
	}, false)
	
	video.addEventListener("pause", function()
	{
		play_pause.id = "video-control-play";
		playing = false;	
	}, false);
	
	function videoPlayPause()
	{
		if (video.paused)
		{
			video.play();
		}
		else
		{
			video.pause();
		}
	}
	
	function videoFullscreen()
	{
		if (fullscreen)
		{
			document.exitFullscreen();
		}
		else
		{
			videoWrapper.requestFullscreen();
		}
	}
	
	play_pause.addEventListener("click", videoPlayPause, false);
	video.addEventListener("click", videoPlayPause, false);
	
	fullscreen_control.addEventListener("click", videoFullscreen, false);
	video.addEventListener("dblclick", videoFullscreen, false);
	
	for (var event of ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "msfullscreenchange"])
	{
		document.addEventListener(event, function()
		{
			if ((document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) == videoWrapper)
			{
				fullscreen_control.id = "video-control-exit_fullscreen";
				videoWrapper.className = "fullscreen";
				fullscreen = true;
			}
			else
			{
				fullscreen_control.id = "video-control-go_fullscreen";
				videoWrapper.className = "";
				fullscreen = false;
			}
		}, false);
	}
	
	function toMinutes(seconds)
	{
		return Math.floor(Math.round(seconds) / 60) + ":" + ("0" + Math.round(seconds) % 60).slice(-2);
	}
	
	video.addEventListener("loadedmetadata", function()
	{
		document.getElementById("video-control-download").href = video.currentSrc;
	}, false);
	
	video.addEventListener("durationchange", function()
	{
		timeTotal.innerHTML = toMinutes(video.duration);
	});
	
	video.addEventListener("timeupdate", function()
	{
		var tmp = video.currentTime / video.duration * progressBar.clientWidth;
		
		timeCurrent.innerHTML = toMinutes(video.currentTime);
		progressCircle.style["left"] = tmp + "px";
		progressCircleFollow.style["width"] = tmp + 5 + "px";
	});
	
	/*var timeout;       // CODE HIDDEN FOR HIDING PROGRESS CIRCLE
	
	progressGroup.addEventListener("mouseenter", function()
	{
		clearTimeout(timeout);
		progressCircle.style["opacity"] = "1";
	}, false);
		
	progressGroup.addEventListener("mouseleave", function()
	{
		timeout = setTimeout(function()
		{
			progressCircle.style["opacity"] = "0";
		}, 3000);
	}, false);*/
	
	function offsetTop(element)
	{
		var offset = 0;
		
		while (element)
		{
			offset += element.offsetTop;
			element = element.offsetParent;
		}
		
		return offset;
	}
	
	function offsetLeft(element)
	{
		var offset = 0;
		
		while (element)
		{
			offset += element.offsetLeft;
			element = element.offsetParent;
		}
		
		return offset;
	}
	
	progressGroup.addEventListener("mousedown", function(event)
	{
		var tmp = event.clientX - offsetLeft(progressBar);
		tmp = 0 > tmp ? 0 : progressBar.clientWidth < tmp ? progressBar.clientWidth : tmp;
		
		video.currentTime = tmp / progressBar.clientWidth * video.duration;
		//progressCircle.style["left"] = tmp + "px !important";
		console.log(tmp);
		console.log(progressCircle.style["left"]);
		
		//progressPadding.addEventListener("mousemove", seekerMouseMove, false);
		//progressCircle.addEventListener("mousemove", seekerMouseMove, false);
		document.addEventListener("mousemove", seekerMouseMove, false);
		document.addEventListener("mouseup", seekerMouseUp, false);
		console.log("Mouse down.");
		console.log("Mousemove event added.")
	}, false);
	
	function seekerMouseMove(event)
	{
		var tmp = event.clientX - offsetLeft(progressBar);			
		tmp = 0 > tmp ? 0 : progressBar.clientWidth < tmp ? progressBar.clientWidth : tmp;

		video.currentTime = tmp / progressBar.clientWidth * video.duration;
		//progressCircle.style["left"] = tmp + "px !important";
		console.log(tmp);
		console.log(progressCircle.style["left"]);
		console.log("Mouse moving while down.");
	}
	
	function seekerMouseUp(event)
	{
		//progressPadding.removeEventListener("mousemove", seekerMouseMove, false);
		//progressCircle.removeEventListener("mousemove", seekerMouseMove, false);
		document.removeEventListener("mousemove", seekerMouseMove, false);
		document.removeEventListener("mouseup", seekerMouseUp, false);
	
		console.log("Mouse up.");
		console.log("Mousemove event removed.")
	}
	
	/*progressPadding.addEventListener("mousedown", seekerMouseDown, false);
	progressPadding.addEventListener("mouseup", seekerMouseUp, false);
	
	progressCircle.addEventListener("mousedown", seekerMouseDown, false);
	progressCircle.addEventListener("mouseup", seekerMouseUp, false);*/
	
	//progressGroup.addEventListener("mousedown", seekerMouseDown, false);
	
	video.addEventListener("volumechange", function()
	{
		if (this.muted || this.volume == 0)
		{
			volume.id = "video-control-volume-mute";
			volumeCircle.style["left"] = "0px";
			volumeCircleFollow.style["width"] = "0px";
			console.log(1);
		}
		else
		{
			if (this.volume < 0.5)
			{
				volume.id = "video-control-volume-low";
				console.log(2);
			}
			else
			{
				volume.id = "video-control-volume-high";
				console.log(3);
			}
			
			var tmp = this.volume * 40;
			volumeCircle.style["left"] = tmp + "px";
			volumeCircleFollow.style["width"] = tmp + 5 + "px";
		}
	}, false);
	
	volume.addEventListener("click", function()
	{
		if (video.muted)
		{
			video.muted = false;
		}
		else
		{
			video.muted = true;
		}
	}, false);
	
	volumeGroup.addEventListener("mousedown", function(event)
	{
		var tmp = event.clientX - offsetLeft(volumeBar);
		tmp = 0 > tmp ? 0 : 40 < tmp ? 40 : tmp;
		
		console.log(tmp);
		video.volume = Math.round(tmp / 2) * 0.05;
		
		document.addEventListener("mousemove", volumeMouseMove, false);
		document.addEventListener("mouseup", volumeMouseUp, false);
		volumeControlsWrapper.removeEventListener("mouseenter", volumeBarShow, false);
		volumeControlsWrapper.removeEventListener("mouseleave", volumeBarHide, false);
	}, false);
	
	function volumeMouseMove(event)
	{
		var tmp = event.clientX - offsetLeft(volumeBar);
		tmp = 0 > tmp ? 0 : 40 < tmp ? 40 : tmp;
		
		video.volume = Math.round(tmp / 2) * 0.05;
	}
	
	function volumeMouseUp(event)
	{
		document.removeEventListener("mousemove", volumeMouseMove, false);
		document.removeEventListener("mouseup", volumeMouseUp, false);
		volumeControlsWrapper.addEventListener("mouseenter", volumeBarShow, false);
		volumeControlsWrapper.addEventListener("mouseleave", volumeBarHide, false);
	}
	
	function volumeBarShow()
	{
		volumeBarWrapper.style["width"] = "50px";
	}
	
	function volumeBarHide()
	{
		volumeBarWrapper.style["width"] = "0px";
	}
	
	volumeControlsWrapper.addEventListener("mouseenter", volumeBarShow, false);
	volumeControlsWrapper.addEventListener("mouseleave", volumeBarHide, false);
	
})();