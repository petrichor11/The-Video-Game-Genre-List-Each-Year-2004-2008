function CreateSlope(chartTitle)
{
	var slope = d3.select(".slope");
	var slopeWidth = slope.node().clientWidth;
	var slopeHeight = slope.node().clientHeight;
	var padding = slopeHeight/20;
	var hPadding = slopeHeight*0.15
	var wPadding = slopeWidth*0.15

	//console.log(chartTitle);

	d3.csv('/data/video_games.csv',d3.autoType).then(data => {
		//console.log(data);

		var game = data.filter(d=>d.Title == chartTitle)[0]
		//slope.selectAll("dot").data.enter().append("circle")
		//.filter(d=>d.title == "Shrek SuperSlam")
		var gamedata = [];
		columnsSize = (d3.keys(game)).length;
		count = 0;
		for (i in d3.keys(game))
		{
			columnName = d3.keys(game)[i]
			if(i>columnsSize-21)
				if(game[`${columnName}`] > 0)
				{
					gamedata.push([game[`${columnName}`],columnName,count])
					count++;
				}
		}

		//console.log(gamedata);
	    var div = d3.select("#tooltip");

		yDomain = [d3.max(gamedata,s=>s[0]),d3.min(gamedata,s=>s[0])];
		xScale = d3.scalePoint().domain(d3.range(gamedata.length)).range([padding,slopeWidth-padding])
		yScale = d3.scaleLog().domain(yDomain).range([hPadding,slopeHeight-hPadding])

		slope.select('g').remove();

		graph = slope.append('g').attr('x',slope.node().clientWidth/2).attr('y',slope.node().clientHeight/2)
		
		/*
		circles = graph.selectAll("circle").data(gamedata).enter()
		.append('circle')
		.attr('r',5)
		.attr('cx',d=>xScale(d[2]))
		.attr('cy',d=>yScale(d[0]));
		*/


		//console.log(d3.max(gamedata,s=>s[0]))
	    const singleLine = d3.line()
	                    .x(d => xScale(d[2]))
	                    .y(d => yScale(d[0]))  
	                    .curve(d3.curveLinear);

		graph.append("path")
	      .datum(gamedata)
	      .attr("fill", "none")
	      .attr("stroke", "red")
	      .attr("stroke-width", slopeHeight/120)
	      .attr("d", singleLine);

	   var columnTitle = graph.append("text")
	   			.attr('class','point-text')
		.attr('font-size',padding/2)
		.attr('fill','grey')
				.attr('x',slopeWidth/2)
		.attr('y',slopeHeight-hPadding/2)
		.style("text-anchor", "middle")
		.style('visibility', 'hidden');
		//.text("AAAAAAAAAAA")
	     
	   graph.selectAll("rect").data(gamedata).enter()
		.append('rect')
				.attr('y',hPadding)
				.attr('x',d => (xScale(d[2])-(slopeHeight/80)/2))
				.attr('width',slopeHeight/80)
				.attr('height',slopeHeight-hPadding*2)
				.attr('stroke', 'black')
				.attr('fill', 'black')
		.on('mouseover', function(d,i) {
			columnTitle.transition()
                   .duration(50)
                   .style("visibility", "initial");
           	columnTitle.text(d[1]);
		})
		/*.on('mousemove', function(d,i) {
                div.style("left", (d3.event.pageX+10) + "px")
                 .style("top", (d3.event.pageY-10) + "px");*/
		.on('mouseout', function(d,i) {
				//console.log(`Mouseout on ${d.properties.name}`);
		
			   columnTitle.style('visibility', 'hidden');
				
			   
			}) 

				graph.selectAll("text").data(gamedata).enter()
		.append('text')
		.attr('class','point-text')
		.attr('font-size',padding/3)
		.attr('fill','grey')
		.attr('x',d=>xScale(d[2])-(slopeHeight/80)/5)
		.attr('y',hPadding)
		.attr("transform","translate(0,"+-padding/5+")")
		.style("text-anchor", "middle")
		.text(d=>d3.format(".0f")(d[0]));

		graph
		.append('text')
		.text("Play Times: "+chartTitle)
		.attr('x',slopeWidth/2)
		.attr('y',slopeHeight/10)
		.style('font-size', `${hPadding/4}px`)
		.attr('fill','grey')
		.style("text-anchor", "middle");
		

  		});
}

