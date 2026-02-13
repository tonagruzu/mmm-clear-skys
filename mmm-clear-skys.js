Module.register("mmm-clear-skys",{
    defaults: {
        img: "PortORcsk.gif",
        update: 1   // In hours
    },
    
    // Define start sequence.
	start: function() {
		Log.info("tsztsz-->Starting module: " + this.name);

		// Schedule update interval.
		var self = this;
		setInterval(function() {
			Log.info("tsztsz --> Refresh: " + this.name);
			self.updateDom();
		}, 1000*self.config.update*3600);
    },
    
    	// Override dom generator.
	getDom: function() {
		var wrapper = document.createElement("div");
		//wrapper.innerHTML = "<img src='https://www.cleardarksky.com/c/" + this.config.img + "'  style='height: 100%; width: 100%; object-fit: contain'>";
		//wrapper.innerHTML = "<img src='https://clearoutside.com/forecast_image_medium/54.38/18.51/forecast.png'  style='height: 100%; width: 100%; object-fit: contain'>";
		Log.info("tsztsz --> Wrapper: " + wrapper.innerHTML);
		
		var timestamp = new Date().getTime(); // Generate a unique timestamp
		wrapper.innerHTML = "<img src='https://clearoutside.com/forecast_image_large/54.38/18.51/forecast.png?t=" + timestamp + "' style='height: 140%; width: 140%; object-fit: contain'>";
			
		return wrapper;
	}
});
