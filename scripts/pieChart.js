

var width;
var height;
//var innerWidth = width - margin.left - margin.right;
//var innerHeight = height - margin.top - margin.bottom;
var margin = 50
var radius// = (Math.min(width, height)) - margin
var color;
var svg = d3.select(".bubble")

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
	
		// create 2 data_set
		//var data1 = {a: 9, b: 20, c:30, d:8, e:12}
		//var data2 = {a: 6, b: 16, c:20, d:14, e:19, f:12}

		console.log(gameData);


		var data3 = gameData.filter( d => +d.Year == '2004');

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


		var dsGenreData = [0,0,0,0,0,0,0];//action, sports, strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation

		for(var i = 0; i < dataDS.length; i++)
		{

			console.log(dataDS[i].Genres);
			var TempData = dataDS[i].Genres.split(",");
			console.log(TempData);
			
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

		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.47).attr("r", 6).style("fill", "#666666")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.425).attr("r", 6).style("fill", "#1b9e77")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.38).attr("r", 6).style("fill", "#d95f02")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.335).attr("r", 6).style("fill", "#7570b3")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.29).attr("r", 6).style("fill", "#e7298a")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.245).attr("r", 6).style("fill", "#66a61e")
		svg.append("circle").attr("cx",width*0.3).attr("cy",-height*0.2).attr("r", 6).style("fill", "#e6ab02")

		svg.append("text").attr("x", width*0.32).attr("y", -height*0.47).text("Action").style("font-size", "15px").attr("alignment-baseline","middle")
		svg.append("text").attr("x", width*0.32).attr("y", -height*0.425).text("Sports").style("font-size", "15px").attr("alignment-baseline","middle")
		svg.append("text").attr("x", width*0.32).attr("y", -height*0.38).text("Strategy").style("font-size", "15px").attr("alignment-baseline","middle")
		svg.append("text").attr("x", width*0.32).attr("y",-height*0.335).text("Role-Playing (RPG)").style("font-size", "15px").attr("alignment-baseline","middle")
		svg.append("text").attr("x", width*0.32).attr("y", -height*0.29).text("Racing / Driving").style("font-size", "15px").attr("alignment-baseline","middle")
		svg.append("text").attr("x", width*0.32).attr("y", -height*0.245).text("Adventure").style("font-size", "15px").attr("alignment-baseline","middle")
		svg.append("text").attr("x", width*0.32).attr("y", -height*0.2).text("Simulation").style("font-size", "15px").attr("alignment-baseline","middle")

		svg.append("text").attr("x", 0 - width* 0.05).attr("y", -150).text("Nintendo DS").style("font-size", "20px").attr("alignment-baseline","middle")

		console.log(dsGenreData);

		var data1 = {a: dsGenreData[0], b: dsGenreData[1], c: dsGenreData[2], d: dsGenreData[3], e: dsGenreData[4], f: dsGenreData[5], g: dsGenreData[6]}


		console.log(data1)
		//var data3 = gameData.filter( d => +d.YearReleased == "2004");

		//var data3DS = data3.filter( d => +d.Console == "Nintendo DS");
		
		//console.log(data3DS)
		
		// set the color scale
		color = d3.scaleOrdinal()
			.domain(["a", "b", "c", "d", "e", "f", "g"])
			.range(d3.schemeDark2);

		console.log("a color: " ,color("a"));
		console.log("b color: " ,color("b"));
		console.log("c color: " ,color("c"));
		console.log("d color: " ,color("d"));
		console.log("e color: " ,color("e"));
		console.log("f color: " ,color("f"));
		console.log("g color: " ,color("g"));

		update(data1)

		//update(data2)

		

	});




}

// A function that create / update the plot for a given variable:
function update(data) {

	// Compute the position of each group on the pie:
	const pie = d3.pie()
	  .value(function(d) {return d[1]; })
	  .sort(function(a, b) { return d3.ascending(a.key, b.key);} ) // This make sure that group order remains the same in the pie chart
	const data_ready = pie(Object.entries(data))
  
	// map to data
	const u = svg.selectAll('path')
	  .data(data_ready)
  
	// Build the pie chart: Basically, each part of the pie is a path that we build using the arc function.


	const arcGenerator = d3.arc()
		.innerRadius(0)
		.outerRadius(radius)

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


