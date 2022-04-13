//const svg = d3.select('#bubble');
var width = 1400
var height = 1400

var margin = 50
var innerWidth = width - margin.left - margin.right;
var innerHeight = height - margin.top - margin.bottom;

var radius = (Math.min(width, height) / 5) - margin

var svg = d3.select(".bubble")

var color;
var gameData;


// This will run when the page loads
document.addEventListener('DOMContentLoaded', () => {
    //mapSvg = d3.select('#map');
    // Load both files before doing anything else
    Promise.all([d3.csv('data/video_games_full.csv')])
                 .then(function(values){

        
        gameData = values[0];
		//drawPieChart();
    });
});



function drawPieChart()
{
	// The radius of the pieplot is half the width or half the height (smallest one). I subtract a bit of margin.
	//var radius = Math.min(width, height) / 2 - margin

	// append the svg object to the div called 'my_dataviz'
	svg = d3.select(".bubble")
	.append("svg")
	  .attr("width", width)
	  .attr("height", height)
	.append("g")
	  .attr("transform", `translate(${width/2}, ${height/5})`);
  
	// create 2 data_set
	var data1 = {a: 9, b: 20, c:30, d:8, e:12}
	var data2 = {a: 6, b: 16, c:20, d:14, e:19, f:12}

	console.log(gameData);

	//var data3 = gameData.filter( d => +d.YearReleased == "2004");

	//var data3DS = data3.filter( d => +d.Console == "Nintendo DS");

	//console.log(data3DS)
	
	// set the color scale
	color = d3.scaleOrdinal()
		.domain(["a", "b", "c", "d", "e", "f"])
		.range(d3.schemeDark2);

		update(data1)

		update(data2)
}

// A function that create / update the plot for a given variable:
function update(data) {

	// Compute the position of each group on the pie:
	const pie = d3.pie()
	  .value(function(d) {return d[1]; })
	  .sort(function(a, b) { return d3.ascending(a.key, b.key);} ) // This make sure that group order remains the same in the pie chart
	const data_ready = pie(Object.entries(data))
  
	// map to data
	const u = svg.selectAll("path")
	  .data(data_ready)
  
	// Build the pie chart: Basically, each part of the pie is a path that we build using the arc function.


	u
	  .join('path')
	  .transition()
	  .duration(1000)
	  .attr('d', d3.arc()
		.innerRadius(0)
		.outerRadius(radius)
	  )
	  .attr('fill', function(d){ return(color(d.data[0])) })
	  .attr("stroke", "white")
	  .style("stroke-width", "2px")
	  .style("opacity", 1)
  
  
  }


