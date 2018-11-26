export default function Time(time)
{
	var seconds = Math.round(time) % 60;
	var minutes = parseInt(time / 60);
	var formattedString;

	if (minutes >= 60)
	{
		formattedString = minutes % 60 + ":" + ("0" + parseInt(minutes / 60)).slice(-2) +
			":" + ("0" + seconds).slice(-2);
	}
	else
	{
		formattedString = parseInt(minutes / 60) + ":" + ("0" + seconds).slice(-2);
	}

	this.time = function()
	{
		return time;
	}

	this.formattedTime = function()
	{
		return formattedString;
	}
}