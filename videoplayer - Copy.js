(function()
{
	var documentElement = document.documentElement;
	var video = document.getElementById("video");
	var videoControls = document.getElementById("video-controls");
	var videoWrapper = document.getElementById("video-wrapper");
	var play_pause = document.getElementById("video-control-play");
	var timeTotal = document.getElementById("video-time-total");
	var timeCurrent = document.getElementById("video-time-current");
	var progressBar = document.getElementById("video-progress-bar");
	var progressPadding = document.getElementById("video-progress-bar-padding");
	var progressCircle = document.getElementById("video-progress-bar-circle");
	var progressCircleFollow = document.getElementById("video-progress-bar-circle-follow");
	var progressBuffer = document.getElementById("video-progress-bar-buffer");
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
	var hideVideoControlsTimeout;
	var progressIndex;
	var fullscreen = false, seeking = false, mouseOnVideoControls = false;
	var paused;
	
	function toMinutes(seconds)
	{
		return Math.floor(Math.round(seconds) / 60) + ":" + ("0" + Math.round(seconds) % 60).slice(-2);
	}
	
	function offsetLeft(element)
	{
		var offset = 0;
		
		while (element)
		{
			if (element === videoWrapper && fullscreen)
			{
				break;
			}
			
			offset += element.offsetLeft;
			element = element.offsetParent;
		}
		
		return offset;
	}
	
	var codeToFunction =
	{
		32: function() // videoPlayPause()
		{
			if (video.paused)
			{
				video.play();
			}
			else
			{
				video.pause();
			}
		},
		
		37: function()
		{
			video.currentTime = Math.max(0, video.currentTime - 5);
		},
		
		38: function()
		{
			video.volume = Math.min(1, video.volume + 0.05);
		},
		
		39: function()
		{
			video.currentTime = Math.min(video.duration, video.currentTime + 5);
		},
		
		40: function()
		{
			video.volume = Math.max(0, video.volume - 0.05);
		},
		
		70: function() // videoFullscreen()
		{
			if (fullscreen)
			{
				document.exitFullscreen();
			}
			else
			{
				videoWrapper.requestFullscreen();
			}
		},
		
		74: function()
		{
			video.currentTime = Math.max(0, video.currentTime - 10);
		},
		
		76: function()
		{
			video.currentTime = Math.min(video.duration, video.currentTime + 10);
		},
		
		77: function()
		{
			if (video.muted)
			{
				video.muted = false;
			}
			else
			{
				video.muted = true;
			}
		}
	}
	
	codeToFunction[75] = codeToFunction[32];
	
	var keyToCode =
	{
		" ": 32,
		"ArrowLeft": 37,
		"ArrowUp": 38,
		"ArrowRight": 39,
		"ArrowDown": 40,
		"f": 70,
		"j": 74,
		"k": 75,
		"l": 76,
		"m": 77
	}
	
	function hideVideoControls()
	{
		videoWrapper.className += " hide-controls";
	}
	
	function showVideoControls()
	{
		clearTimeout(hideVideoControlsTimeout);
		videoWrapper.className = videoWrapper.className.replace(/ hide-controls/, "");
	}
	
	function videoProgressBarAdjust()
	{
		var tmp = video.currentTime / video.duration * progressBar.clientWidth;
		
		timeCurrent.innerHTML = toMinutes(video.currentTime);
		progressCircle.style["left"] = tmp + "px";
		progressCircleFollow.style["width"] = tmp + 5 + "px";
		
		if (video.buffered.length > 0)
		{
			progressBuffer.style["width"] = video.buffered.end(progressIndex) / video.duration * progressBar.clientWidth + "px";
		}
	}
	
	videoWrapper.requestFullscreen = videoWrapper.requestFullscreen || videoWrapper.webkitRequestFullscreen || videoWrapper.mozRequestFullScreen || videoWrapper.msRequestFullscreen;
	document.exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
	
	video.addEventListener("play", function()
	{
		play_pause.id = "video-control-pause";
		hideVideoControlsTimeout = setTimeout(hideVideoControls, 3000);
	}, false)
	
	video.addEventListener("pause", function()
	{
		showVideoControls();
		
		if (!seeking)
		{
			play_pause.id = "video-control-play";
		}
	}, false);
	
	video.addEventListener("progress", function()
	{
		if (video.buffered.length)
		{
			progressIndex = 0;
			bufferedLength = video.buffered.length - 1;
			
			for (var index = 0; progressIndex < bufferedLength && !(video.currentTime >= video.buffered.start(progressIndex) && video.currenttime <= video.buffered.end(progressIndex)); progressIndex++) {}
			
			progressBuffer.style["width"] = video.buffered.end(progressIndex) / video.duration * progressBar.clientWidth + "px";
		}
	}, false);
	
	videoWrapper.addEventListener("mousemove", function()
	{
		if (!video.paused)
		{
			showVideoControls();
			
			if (!mouseOnVideoControls)
			{
				hideVideoControlsTimeout = setTimeout(hideVideoControls, 3000);
			}
		}
	}, false);
	
	videoWrapper.addEventListener("mouseleave", function()
	{
		if (!video.paused)
		{
			hideVideoControls();
		}
	}, false);
	
	videoControls.addEventListener("mouseenter", function()
	{
		mouseOnVideoControls = true;
	}, false);
	
	videoControls.addEventListener("mouseleave", function()
	{
		mouseOnVideoControls = false;
	}, false);
	
	video.addEventListener("loadedmetadata", function()
	{
		document.getElementById("video-control-download").href = video.currentSrc;
	}, false);
	
	video.addEventListener("durationchange", function()
	{
		timeTotal.innerHTML = toMinutes(video.duration);
	});
	
	video.addEventListener("timeupdate", videoProgressBarAdjust);
	
	video.addEventListener("volumechange", function()
	{
		if (this.muted || this.volume == 0)
		{
			volume.id = "video-control-volume-mute";
			volumeCircle.style["left"] = "0px";
			volumeCircleFollow.style["width"] = "0px";
		}
		else
		{
			if (this.volume < 0.5)
			{
				volume.id = "video-control-volume-low";
			}
			else
			{
				volume.id = "video-control-volume-high";
			}
			
			var tmp = this.volume * 40;
			volumeCircle.style["left"] = tmp + "px";
			volumeCircleFollow.style["width"] = tmp + 5 + "px";
		}
	}, false);
	
	videoWrapper.addEventListener("keydown", function(event)
	{
		var func = event.key ? codeToFunction[keyToCode[event.key]] : codeToFunction[event.keyCode || event.which];
		
		if (func)
		{
			func();
			event.preventDefault();
			event.stopPropagation();
		}
	}, false);
	
	video.addEventListener("click", function() {codeToFunction[32](); this.focus()}, false);
	video.addEventListener("dblclick", codeToFunction[70], false);
	
	play_pause.addEventListener("click", codeToFunction[32], false);
	fullscreen_control.addEventListener("click", codeToFunction[70], false);
	
	for (var event of ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "msfullscreenchange"])
	{
		document.addEventListener(event, function()
		{
			if ((document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) == videoWrapper)
			{
				fullscreen_control.id = "video-control-exit_fullscreen";
				videoWrapper.className += " fullscreen";
				fullscreen = true;
			}
			else
			{
				fullscreen_control.id = "video-control-go_fullscreen";
				videoWrapper.className = videoWrapper.className.replace(/ fullscreen/, "");
				fullscreen = false;
			}
			
			videoProgressBarAdjust();
		}, false);
	}
	
	progressGroup.addEventListener("mousedown", function(event)
	{
		paused = video.paused;
		seeking = true;
		
		video.pause();
		
		var tmp = event.clientX - offsetLeft(progressBar) + documentElement.scrollLeft;
		tmp = 0 > tmp ? 0 : progressBar.clientWidth < tmp ? progressBar.clientWidth : tmp;
		
		video.currentTime = tmp / progressBar.clientWidth * video.duration;
		document.addEventListener("mousemove", seekerMouseMove, false);
		document.addEventListener("mouseup", seekerMouseUp, false);
	}, false);
	
	function seekerMouseMove(event)
	{
		var tmp = event.clientX - offsetLeft(progressBar) + documentElement.scrollLeft;
		tmp = 0 > tmp ? 0 : progressBar.clientWidth < tmp ? progressBar.clientWidth : tmp;

		video.currentTime = tmp / progressBar.clientWidth * video.duration;
	}
	
	function seekerMouseUp(event)
	{
		if (!paused)
		{
			video.play();
		}
		
		seeking = false;
		
		document.removeEventListener("mousemove", seekerMouseMove, false);
		document.removeEventListener("mouseup", seekerMouseUp, false);
	}
	
	volume.addEventListener("click", codeToFunction[77], false);
	
	volumeGroup.addEventListener("mousedown", function(event)
	{
		var tmp = event.clientX - offsetLeft(volumeBar);
		tmp = 0 > tmp ? 0 : 40 < tmp ? 40 : tmp;
		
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
	
	videoWrapper.focus();
	
})();