

var width;
var height;
//var innerWidth = width - margin.left - margin.right;
//var innerHeight = height - margin.top - margin.bottom;
var margin = 50
var radius// = (Math.min(width, height)) - margin
var color;
var svg = d3.select(".bubble")
var scaleDomain = [];
var year;

/*
// This will run when the page loads
document.addEventListener('DOMContentLoaded', () => {
    //mapSvg = d3.select('#map');
    // Load both files before doing anything else
    Promise.all([d3.csv('data/video_games_full.csv')])
                 .then(function(values){

        
        gameData = values[0];
		drawPieChart();
    });
});
*/


function drawPieChart()
{
	svg.selectAll('*').remove();
	// fixing code
	var gameData;		//.filter( d => +d.YearReleased == '2005');
	var slope = d3.select(".bubble");
	width = slope.node().clientWidth;
	height = slope.node().clientHeight;
	radius = (Math.min(width, height)/4) - margin


	console.log("Width: " ,width, "Height: ", height, "Radius: " ,radius);


	d3.csv('/data/video_games.csv',d3.autoType).then(data => {
		console.log(data);

		gameData = data;


		//const svg = d3.select('#bubble');
 

		// The radius of the pieplot is half the width or half the height (smallest one). I subtract a bit of margin.
		//var radius = Math.min(width, height) / 2 - margin

		// append the svg object to the div called 'my_dataviz'


		
		svg = d3.select(".bubble")
		.append("svg")
		.attr("width", width)
		.attr("height", height)
		.append("g")
		.attr("transform", `translate(${width/2}, ${height/2})`);


		svg
		.append('text')
		.text("Number of Games in each Genre by Console: ")
		.attr('x',0)
		.attr('y',-height/3)
		.attr('fill','grey')
		.style("font-size", "30px")
		.style("text-anchor", "middle")
		.attr('fill','grey');

	
		// create 2 data_set
		//var data1 = {a: 9, b: 20, c:30, d:8, e:12}
		//var data2 = {a: 6, b: 16, c:20, d:14, e:19, f:12}

		console.log(gameData);


		year = d3.select('#year-input').property('value');
		//year = "2006";

		var data3 = gameData.filter( d => +d.Year == year);

		console.log(data3);
		
		// Get console data
		var dataDS = data3.filter( d => d.Console == 'Nintendo DS');
		var dataPSP = data3.filter( d => d.Console == 'Sony PSP');
		var dataXBOX = data3.filter( d => d.Console == 'X360');
		var dataPs3 = data3.filter( d => d.Console == 'PlayStation 3');
		var dataWii = data3.filter( d => d.Console == 'Nintendo Wii');
 
		console.log("DsData" , dataDS)
		console.log("PSP data" , dataPSP)
		console.log("Xbox data" , dataXBOX)
		console.log("Ps3 data" , dataPs3)
		console.log("Wii data" , dataWii)

		// DS data
		var dsGenreData = [0,0,0,0,0,0,0];//action, sports, strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation

		for(var i = 0; i < dataDS.length; i++)
		{

			//console.log(dataDS[i].Genres);
			var TempData = dataDS[i].Genres.split(",");
			//console.log(TempData);
			
			for(var j = 0; j < TempData.length; j++)
			{
				if(TempData[j] == "Action")
					dsGenreData[0] += 1;

				if(TempData[j] == "Sports")
					dsGenreData[1] += 1;

				if(TempData[j] == "Strategy")
					dsGenreData[2] += 1;

				if(TempData[j] == "Role-Playing (RPG)")
					dsGenreData[3] += 1;

				if(TempData[j] == "Racing / Driving")
					dsGenreData[4] += 1;

				if(TempData[j] == "Adventure")
					dsGenreData[5] += 1;

				if(TempData[j] == "Simulation")
					dsGenreData[6] += 1;
			}

		}

		// PSP data
		var pspGenreData = [0,0,0,0,0,0,0];//action, sports, strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation

		for(var i = 0; i < dataPSP.length; i++)
		{

			//console.log(dataPSP[i].Genres);
			var TempData = dataPSP[i].Genres.split(",");
			//console.log(TempData);
			
			for(var j = 0; j < TempData.length; j++)
			{
				if(TempData[j] == "Action")
					pspGenreData[0] += 1;

				if(TempData[j] == "Sports")
					pspGenreData[1] += 1;

				if(TempData[j] == "Strategy")
					pspGenreData[2] += 1;

				if(TempData[j] == "Role-Playing (RPG)")
					pspGenreData[3] += 1;

				if(TempData[j] == "Racing / Driving")
					pspGenreData[4] += 1;

				if(TempData[j] == "Adventure")
					pspGenreData[5] += 1;

				if(TempData[j] == "Simulation")
					pspGenreData[6] += 1;
			}

		}

		// Xbox data
		var xboxGenreData = [0,0,0,0,0,0,0];//action, sports, strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation

		for(var i = 0; i < dataXBOX.length; i++)
		{

			//console.log(dataXBOX[i].Genres);
			var TempData = dataXBOX[i].Genres.split(",");
			//console.log(TempData);
			
			for(var j = 0; j < TempData.length; j++)
			{
				if(TempData[j] == "Action")
					xboxGenreData[0] += 1;

				if(TempData[j] == "Sports")
					xboxGenreData[1] += 1;

				if(TempData[j] == "Strategy")
					xboxGenreData[2] += 1;

				if(TempData[j] == "Role-Playing (RPG)")
					xboxGenreData[3] += 1;

				if(TempData[j] == "Racing / Driving")
					xboxGenreData[4] += 1;

				if(TempData[j] == "Adventure")
					xboxGenreData[5] += 1;

				if(TempData[j] == "Simulation")
					xboxGenreData[6] += 1;
			}

		}

		// PlayStation3 Data

		var ps3GenreData = [0,0,0,0,0,0,0];//action, sports, strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation

		for(var i = 0; i < dataPs3.length; i++)
		{

			//console.log(dataPs3[i].Genres);
			var TempData = dataPs3[i].Genres.split(",");
			//console.log(TempData);
			
			for(var j = 0; j < TempData.length; j++)
			{
				if(TempData[j] == "Action")
					ps3GenreData[0] += 1;

				if(TempData[j] == "Sports")
					ps3GenreData[1] += 1;

				if(TempData[j] == "Strategy")
					ps3GenreData[2] += 1;

				if(TempData[j] == "Role-Playing (RPG)")
					ps3GenreData[3] += 1;

				if(TempData[j] == "Racing / Driving")
					ps3GenreData[4] += 1;

				if(TempData[j] == "Adventure")
					ps3GenreData[5] += 1;

				if(TempData[j] == "Simulation")
					ps3GenreData[6] += 1;
			}

		}


		// Nintendo Wii Data

		var wiiGenreData = [0,0,0,0,0,0,0];//action, sports, strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation

		for(var i = 0; i < dataWii.length; i++)
		{

			//console.log(dataWii[i].Genres);
			var TempData = dataWii[i].Genres.split(",");
			//console.log(TempData);
			
			for(var j = 0; j < TempData.length; j++)
			{
				if(TempData[j] == "Action")
					wiiGenreData[0] += 1;

				if(TempData[j] == "Sports")
					wiiGenreData[1] += 1;

				if(TempData[j] == "Strategy")
					wiiGenreData[2] += 1;

				if(TempData[j] == "Role-Playing (RPG)")
					wiiGenreData[3] += 1;

				if(TempData[j] == "Racing / Driving")
					wiiGenreData[4] += 1;

				if(TempData[j] == "Adventure")
					wiiGenreData[5] += 1;

				if(TempData[j] == "Simulation")
					wiiGenreData[6] += 1;
			}

		}



		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.47).attr("r", 6).style("fill", "#FF2400")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.425).attr("r", 6).style("fill", "#DD0000")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.38).attr("r", 6).style("fill", "#A45A52")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.335).attr("r", 6).style("fill", "#5E1914")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.29).attr("r", 6).style("fill", "#420D09")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.245).attr("r", 6).style("fill", "#B43757")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.2).attr("r", 6).style("fill", "#800000")

		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y", -height*0.47).text("Action").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')
		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y", -height*0.425).text("Sports").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')
		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y", -height*0.38).text("Strategy").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')
		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y",-height*0.335).text("Role-Playing (RPG)").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')
		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y", -height*0.29).text("Racing / Driving").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')
		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y", -height*0.245).text("Adventure").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')
		svg.append("text").attr("x", width*0.32).attr('fill','grey').attr("y", -height*0.2).text("Simulation").style("font-size", "15px").attr("alignment-baseline","middle").attr('fill','grey')


		

		console.log(dsGenreData);

		var data1 = {a: dsGenreData[0], b: dsGenreData[1], c: dsGenreData[2], d: dsGenreData[3], e: dsGenreData[4], f: dsGenreData[5], g: dsGenreData[6]}

		var data2 = {a: pspGenreData[0], b: pspGenreData[1], c: pspGenreData[2], d: pspGenreData[3],e: pspGenreData[4],f: pspGenreData[5],g: pspGenreData[6]}
		var data3 = {a: xboxGenreData[0], b: xboxGenreData[1], c: xboxGenreData[2], d: xboxGenreData[3],e: xboxGenreData[4],f: xboxGenreData[5],g: xboxGenreData[6]}
		var data4 = {a: ps3GenreData[0], b: ps3GenreData[1], c: ps3GenreData[2], d: ps3GenreData[3],e: ps3GenreData[4],f: ps3GenreData[5],g: ps3GenreData[6]}
		var data5 = {a: wiiGenreData[0], b: wiiGenreData[1], c: wiiGenreData[2], d: wiiGenreData[3],e: wiiGenreData[4],f: wiiGenreData[5],g: wiiGenreData[6]}


		//console.log(data1)
		//console.log(data2)
		//var data3 = gameData.filter( d => +d.YearReleased == "2004");

		//var data3DS = data3.filter( d => +d.Console == "Nintendo DS");
		
		//console.log(data3DS)
		
		// set the color scale
		color = d3.scaleOrdinal()
			.domain(["a", "b", "c", "d", "e", "f", "g"])
			.range(["#FF2400", "#DD0000", "#A45A52", "#5E1914", "#DFF2800", "#B43757", "#800000"])
			//.range(d3.schemeDark2);
		/*
		console.log("a color: " ,color("a"));
		console.log("b color: " ,color("b"));
		console.log("c color: " ,color("c"));
		console.log("d color: " ,color("d"));
		console.log("e color: " ,color("e"));
		console.log("f color: " ,color("f"));
		console.log("g color: " ,color("g"));
		*/

		scaleDomain = [];
		
		// create string for scale domain
		if(dataDS.length != 0)
		{
			scaleDomain.push("a");
		}

		if(dataPSP.length != 0)
		{
			scaleDomain.push("b");
		}

		if(dataXBOX.length != 0)
		{
			scaleDomain.push("c");
		}

		if(dataPs3.length != 0)
		{
			scaleDomain.push("d");
		}

		if(dataWii.length != 0)
		{
			scaleDomain.push("e");
		}


		// draw pie charts
		if(dataDS.length != 0)
		{
			update(data1,1, dataDS.length)
		}

		if(dataPSP.length != 0)
		{
			update(data2,2, dataPSP.length)
		}

		if(dataXBOX.length != 0)
		{
			update(data3,3, dataXBOX.length)
		}

		if(dataPs3.length != 0)
		{
			update(data4,4, dataPs3.length)
		}

		if(dataWii.length != 0)
		{
			update(data5,5, dataWii.length)
		}

	});




}

// A function that create / update the plot for a given variable:
function update(data, num, size) {




	
	// Compute the position of each group on the pie:
	var pie = d3.pie()
	  .value(function(d) {return d[1]; })
	  .sort(function(a, b) { return d3.ascending(a.key, b.key);} ) // This make sure that group order remains the same in the pie chart


	const data_ready = pie(Object.entries(data))

	//var domainString = ["a", "b", "c", "d", "e"];

	//console.log("Top: " ,width/9.4);
	//console.log("Bottom: " ,width/7.1);

	if(scaleDomain.length == 2)
	{
		var sizeScale = d3.scaleLinear()
		.domain([1, 50]) // data space  width/70, width/47
		.range([ width/9.4, width/7.1 ]);

		config = ({
			domain: scaleDomain, 
			padding: 0.6, 
			round: true, 
			range: [-width/2.3, width/2.3]
		})
	}
	else
	if(scaleDomain.length == 3)
	{
		var sizeScale = d3.scaleLinear()
		.domain([1, 50]) // data space  width/70, width/47
		.range([ width/14.1, width/9.4 ]);

		config = ({
			domain: scaleDomain, 
			padding: 0.6, 
			round: true, 
			range: [-width/2.3, width/2.3]
		})
	}
	else
	{
		var sizeScale = d3.scaleLinear()
		.domain([1, 50]) // data space  width/70, width/47
		.range([ width/35, width/17.5 ]);

		config = ({
			domain: scaleDomain, 
			padding: 0.2, 
			round: true, 
			range: [-width/2.3, width/2.3]
		})
	}




	var scale = d3.scalePoint()
	.domain(config.domain)
	.range(config.range)
	.padding(config.padding)
	.round(config.round)
	

	/*
	console.log(scale("a"));
	console.log(scale("b"));
	console.log(scale("c"));
	console.log(scale("d"));
	console.log(scale("e"));
	*/

	// map to data

	/*
	const u = svg.selectAll('path')
	  .data(data_ready)
	*/
	// Build the pie chart: Basically, each part of the pie is a path that we build using the arc function.




	if(num == 1)
	{
		const arcGenerator = d3.arc()
			.innerRadius(0)
			.outerRadius(sizeScale(size))

		svg.append("text").attr("x", scale("a") ).attr("y", height/3).text("Nintendo DS").style("font-size", "20px").attr("alignment-baseline","auto").style("text-anchor", "middle").attr('fill','grey')

		svg
		.selectAll('mySlices')
		.data(data_ready)
		.join('path')
			.attr('d', arcGenerator)
			.attr('fill', function(d){
				console.log(color(d.data[0]))
				return(color(d.data[0])) })
			.attr("stroke", "black")
			.style("stroke-width", "2px")
			.attr("transform", `translate(${ scale("a") }, ${0})`)
			.attr("x", 400)
			.style("opacity", 0.7)
		.on('mouseover', function(d,i) {
			console.log("Mouse over", d.data);


			//drawPopUp(stateTip, yearData,d.properties.name);
			
			d3.select(this).transition()
			.duration('50')
			.attr('stroke-width', '3');

			var message = "";

			switch(d.data[0])
			{
				case "a":
					message = "Action";
				break;
				
				case "b":
					message = "Sports";
				break;

				case "c":
					message = "Strategy";
				break;

				case "d":
					message = "Role-Playing (RPG)";
				break;

				case "e":
					message = "Racing / Driving";
				break;

				case "f":
					message = "Adventure";
				break;

				case "g":
					message = "Simulation";
				break;


			}
	
			d3.select('#tooltip')
			.style('visibility', 'visible')
			.html("Genre: " + message + "<br/>" + "Number of Games: " + d.data[1])
			.style("left", (d3.event.pageX + 10) + "px")
			.style("top", (d3.event.pageY - 15) + "px");
			
			})
			.on('mouseout', function(d,i) {
				//console.log(`Mouseout on ${d.properties.name}`);
		
			   d3.select('#tooltip')
			   .style('visibility', 'hidden')
				
			   
			   d3.select(this).transition()
			   .duration('50')
			   .attr('stroke-width', '1');
			   
			})    
			.on('click', function(d,i) {
				var message = "";
				switch(d.data[0])
				{
					case "a":
						message = "Action";
					break;
					
					case "b":
						message = "Sports";
					break;
	
					case "c":
						message = "Strategy";
					break;
	
					case "d":
						message = "Role-Playing (RPG)";
					break;
	
					case "e":
						message = "Racing / Driving";
					break;
	
					case "f":
						message = "Adventure";
					break;
	
					case "g":
						message = "Simulation";
					break;
				}
				console.log(`Click on ${message}`);
				drawBarChart(year,message,15);
				CreateLine(year,message);
				//drawLineChart(d.properties.name);
			})

	}
	else
	if(num == 2)
	{
		const arcGenerator = d3.arc()
			.innerRadius(0)
			.outerRadius(sizeScale(size))
		
		svg.append("text").attr("x", scale("b") ).attr("y", height/3).text("Sony PSP").style("font-size", "20px").attr("alignment-baseline","center").style("text-anchor", "middle").attr('fill','grey')
		
		svg
		.selectAll('mySlices')
		.data(data_ready)
		.join('path')
			.attr('d', arcGenerator)
			.attr('fill', function(d){ return(color(d.data[0])) })
			.attr("stroke", "black")
			.style("stroke-width", "2px")
			.attr("transform", `translate(${scale("b") }, ${0})`)
			.style("opacity", 0.7)
			.on('mouseover', function(d,i) {
				console.log("Mouse over", d.data);
	
	
				//drawPopUp(stateTip, yearData,d.properties.name);
				
				d3.select(this).transition()
				.duration('50')
				.attr('stroke-width', '3');
	
				var message = "";
	
				switch(d.data[0])
				{
					case "a":
						message = "Action";
					break;
					
					case "b":
						message = "Sports";
					break;
	
					case "c":
						message = "Strategy";
					break;
	
					case "d":
						message = "Role-Playing (RPG)";
					break;
	
					case "e":
						message = "Racing / Driving";
					break;
	
					case "f":
						message = "Adventure";
					break;
	
					case "g":
						message = "Simulation";
					break;
	
	
				}
		
				d3.select('#tooltip')
				.style('visibility', 'visible')
				.html("Genre: " + message + "<br/>" + "Number of Games: " + d.data[1])
				.style("left", (d3.event.pageX + 10) + "px")
				.style("top", (d3.event.pageY - 15) + "px");
				
				})
				.on('mouseout', function(d,i) {
					//console.log(`Mouseout on ${d.properties.name}`);
			
				   d3.select('#tooltip')
				   .style('visibility', 'hidden')
					
				   
				   d3.select(this).transition()
				   .duration('50')
				   .attr('stroke-width', '1');
				   
				})    
				.on('click', function(d,i) {
					var message = "";
					switch(d.data[0])
					{
						case "a":
							message = "Action";
						break;
						
						case "b":
							message = "Sports";
						break;
		
						case "c":
							message = "Strategy";
						break;
		
						case "d":
							message = "Role-Playing (RPG)";
						break;
		
						case "e":
							message = "Racing / Driving";
						break;
		
						case "f":
							message = "Adventure";
						break;
		
						case "g":
							message = "Simulation";
						break;
					}
					console.log(`Click on ${message}`);
					drawBarChart(year,message,15);
					 CreateLine(year,message);
					//drawLineChart(d.properties.name);
				})
	}
	else
	if(num == 3)
	{
		const arcGenerator = d3.arc()
			.innerRadius(0)
			.outerRadius(sizeScale(size))

		svg.append("text").attr("x", scale("c") ).attr("y", height/3).text("Xbox 360").style("font-size", "20px").attr("alignment-baseline","center").style("text-anchor", "middle").attr('fill','grey')

		svg
		.selectAll('mySlices')
		.data(data_ready)
		.join('path')
			.attr('d', arcGenerator)
			.attr('fill', function(d){ return(color(d.data[0])) })
			.attr("stroke", "black")
			.style("stroke-width", "2px")
			.attr("transform", `translate(${scale("c") }, ${0})`)
			.style("opacity", 0.7)
			.on('mouseover', function(d,i) {
				console.log("Mouse over", d.data);
	
	
				//drawPopUp(stateTip, yearData,d.properties.name);
				
				d3.select(this).transition()
				.duration('50')
				.attr('stroke-width', '3');
	
				var message = "";
	
				switch(d.data[0])
				{
					case "a":
						message = "Action";
					break;
					
					case "b":
						message = "Sports";
					break;
	
					case "c":
						message = "Strategy";
					break;
	
					case "d":
						message = "Role-Playing (RPG)";
					break;
	
					case "e":
						message = "Racing / Driving";
					break;
	
					case "f":
						message = "Adventure";
					break;
	
					case "g":
						message = "Simulation";
					break;
	
	
				}
		
				d3.select('#tooltip')
				.style('visibility', 'visible')
				.html("Genre: " + message + "<br/>" + "Number of Games: " + d.data[1])
				.style("left", (d3.event.pageX + 10) + "px")
				.style("top", (d3.event.pageY - 15) + "px");
				
				})
				.on('mouseout', function(d,i) {
					//console.log(`Mouseout on ${d.properties.name}`);
			
				   d3.select('#tooltip')
				   .style('visibility', 'hidden')
					
				   
				   d3.select(this).transition()
				   .duration('50')
				   .attr('stroke-width', '1');
				   
				}) 
				.on('click', function(d,i) {
					var message = "";
					switch(d.data[0])
					{
						case "a":
							message = "Action";
						break;
						
						case "b":
							message = "Sports";
						break;
		
						case "c":
							message = "Strategy";
						break;
		
						case "d":
							message = "Role-Playing (RPG)";
						break;
		
						case "e":
							message = "Racing / Driving";
						break;
		
						case "f":
							message = "Adventure";
						break;
		
						case "g":
							message = "Simulation";
						break;
					}
					console.log(`Click on ${message}`);
					drawBarChart(year,message,15);
					CreateLine(year,message);
					//drawLineChart(d.properties.name);
				})  
	}
	else
	if(num == 4)
	{
		const arcGenerator = d3.arc()
			.innerRadius(0)
			.outerRadius(sizeScale(size))

		svg.append("text").attr("x", scale("d") ).attr("y", height/3).text("PlayStation 3").style("font-size", "20px").attr("alignment-baseline","center").style("text-anchor", "middle").attr('fill','grey')
		
		svg
		.selectAll('mySlices')
		.data(data_ready)
		.join('path')
			.attr('d', arcGenerator)
			.attr('fill', function(d){ return(color(d.data[0])) })
			.attr("stroke", "black")
			.style("stroke-width", "2px")
			.attr("transform", `translate(${scale("d") }, ${0})`)
			.style("opacity", 0.7)
			.on('mouseover', function(d,i) {
				console.log("Mouse over", d.data);
	
	
				//drawPopUp(stateTip, yearData,d.properties.name);
				
				d3.select(this).transition()
				.duration('50')
				.attr('stroke-width', '3');
	
				var message = "";
	
				switch(d.data[0])
				{
					case "a":
						message = "Action";
					break;
					
					case "b":
						message = "Sports";
					break;
	
					case "c":
						message = "Strategy";
					break;
	
					case "d":
						message = "Role-Playing (RPG)";
					break;
	
					case "e":
						message = "Racing / Driving";
					break;
	
					case "f":
						message = "Adventure";
					break;
	
					case "g":
						message = "Simulation";
					break;
	
	
				}
		
				d3.select('#tooltip')
				.style('visibility', 'visible')
				.html("Genre: " + message + "<br/>" + "Number of Games: " + d.data[1])
				.style("left", (d3.event.pageX + 10) + "px")
				.style("top", (d3.event.pageY - 15) + "px");
				
				})
				.on('mouseout', function(d,i) {
					//console.log(`Mouseout on ${d.properties.name}`);
			
				   d3.select('#tooltip')
				   .style('visibility', 'hidden')
					
				   
				   d3.select(this).transition()
				   .duration('50')
				   .attr('stroke-width', '1');
				   
				})    
				.on('click', function(d,i) {
					var message = "";
					switch(d.data[0])
					{
						case "a":
							message = "Action";
						break;
						
						case "b":
							message = "Sports";
						break;
		
						case "c":
							message = "Strategy";
						break;
		
						case "d":
							message = "Role-Playing (RPG)";
						break;
		
						case "e":
							message = "Racing / Driving";
						break;
		
						case "f":
							message = "Adventure";
						break;
		
						case "g":
							message = "Simulation";
						break;
					}
					console.log(`Click on ${message}`);
					drawBarChart(year,message,15);
					CreateLine(year,message);
					//drawLineChart(d.properties.name);
				})
	}
	else
	if(num == 5)
	{
		const arcGenerator = d3.arc()
			.innerRadius(0)
			.outerRadius(sizeScale(size))

		svg.append("text").attr("x", scale("e") ).attr("y", height/3).text("Nintendo Wii").style("font-size", "20px").attr("alignment-baseline","center").style("text-anchor", "middle").attr('fill','grey')

		svg
		.selectAll('mySlices')
		.data(data_ready)
		.join('path')
			.attr('d', arcGenerator)
			.attr('fill', function(d){ return(color(d.data[0])) })
			.attr("stroke", "black")
			.style("stroke-width", "2px")
			.attr("transform", `translate(${scale("e") }, ${0})`)
			.style("opacity", 0.7)
			.on('mouseover', function(d,i) {
				console.log("Mouse over", d.data);
	
	
				//drawPopUp(stateTip, yearData,d.properties.name);
				
				d3.select(this).transition()
				.duration('50')
				.attr('stroke-width', '3');
	
				var message = "";
	
				switch(d.data[0])
				{
					case "a":
						message = "Action";
					break;
					
					case "b":
						message = "Sports";
					break;
	
					case "c":
						message = "Strategy";
					break;
	
					case "d":
						message = "Role-Playing (RPG)";
					break;
	
					case "e":
						message = "Racing / Driving";
					break;
	
					case "f":
						message = "Adventure";
					break;
	
					case "g":
						message = "Simulation";
					break;
				}
		
				d3.select('#tooltip')
				.style('visibility', 'visible')
				.html("Genre: " + message + "<br/>" + "Number of Games: " + d.data[1])
				.style("left", (d3.event.pageX + 10) + "px")
				.style("top", (d3.event.pageY - 15) + "px");
				
				})
				.on('mouseout', function(d,i) {
					//console.log(`Mouseout on ${d.properties.name}`);
			
				   d3.select('#tooltip')
				   .style('visibility', 'hidden')
					
				   
				   d3.select(this).transition()
				   .duration('50')
				   .attr('stroke-width', '1');
				   
				})    
				.on('click', function(d,i) {
					var message = "";
					switch(d.data[0])
					{
						case "a":
							message = "Action";
						break;
						
						case "b":
							message = "Sports";
						break;
		
						case "c":
							message = "Strategy";
						break;
		
						case "d":
							message = "Role-Playing (RPG)";
						break;
		
						case "e":
							message = "Racing / Driving";
						break;
		
						case "f":
							message = "Adventure";
						break;
		
						case "g":
							message = "Simulation";
						break;
					}
					console.log(`Click on ${message}`);
					drawBarChart(year,message,15);
					CreateLine(year,message);
					//drawLineChart(d.properties.name);
				})

	}

	/*
	if(num == 1)
	{

		console.log("We in  #1");
		u
		.enter()
		.append('path')
		//.merge(u)
		//.transition()
		//.duration(1000)
		.attr('d', arcGenerator)
		.attr('fill', function(d){
			console.log("color: " ,color(d.data));
			return(color(d.data)) })
		.attr("stroke", "white")
		.style("stroke-width", "2px")
		.attr("transform", `translate(${0}, ${0})`)
		.style("opacity", 1)
	}
	else
	if(num == 2)
	{
		console.log("We in  #2");

		u
		.enter()
		.append('path')
		//.merge(u)
		//.transition()
		//.duration(1000)
		.attr('d', arcGenerator)
		.attr('fill', function(d){
			console.log("color: " ,color(d.data));
			return(color(d.data)) })
		.attr("stroke", "white")
		.style("stroke-width", "2px")
		.attr("transform", `translate(${100}, ${100})`)
		.style("opacity", 1)
	}
	*/

	// chart 2

	
	console.log("Creating chart 2");

 	// Compute the position of each group on the pie:
	 /*
	 const pie2 = d3.pie()
	 .value(function(d) {return d[1]; })
	 .sort(function(a, b) { return d3.ascending(a.key, b.key);} ) // This make sure that group order remains the same in the pie chart
		*/

		/*
   const data_ready2 = pie(Object.entries(data2))
 
   // map to data
   const u2 = svg.selectAll('path')
	 .data(data_ready2)
 
   // Build the pie chart: Basically, each part of the pie is a path that we build using the arc function.


   const arcGenerator2 = d3.arc()
	   .innerRadius(0)
	   .outerRadius(30)

   u2
   .enter()
   .append('path')
   //.merge(u)
   //.transition()
   //.duration(1000)
   .attr('d', arcGenerator2)
   .attr('fill', function(d){
	   return(color(d.data)) })
   .attr("stroke", "white")
   .style("stroke-width", "2px")
   .attr("transform", `translate(${0}, ${0})`)
   .style("opacity", 1) 
  */
  }


