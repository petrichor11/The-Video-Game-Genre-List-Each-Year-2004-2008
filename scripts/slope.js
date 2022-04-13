function CreateSlope()
{
	var slope = d3.select(".slope");
	var slopeWidth = slope.node().clientWidth;
	var slopeHeight = slope.node().clientHeight;
	var padding = slopeHeight/10;

	d3.csv('/data/video_games.csv',d3.autoType).then(data => {
		console.log(data);

		var game = data.filter(d=>d.Title == "Shrek SuperSlam")[0]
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

		console.log(gamedata);

		yDomain = [d3.max(gamedata)[0],d3.min(gamedata)[0]];
		xScale = d3.scalePoint().domain(d3.range(gamedata.length)).range([padding,slopeWidth-padding])
		yScale = d3.scaleLog().domain(yDomain).range([padding,slopeHeight-padding])

		
		slope.selectAll("circle").data(gamedata).enter()
		.append('circle')
		.attr('class','point')
		.attr('r',5)
		.attr('cx',d=>xScale(d[2]))
		.attr('cy',d=>yScale(d[0]));
		

		slope.selectAll("text").data(gamedata).enter()
		.append('text')
		.attr('class','point-text')
		.attr('font-size',14)
		.attr('x',d=>xScale(d[2]))
		.attr('y',d=>yScale(d[0]))
		.attr("transform","translate(0,-10)")
		.text(d=>d[0]);
		/*
		slope.append("path")
	      .datum(gamedata)
	      .attr("fill", "none")
	      .attr("stroke", "red")
	      .attr("stroke-width", 1.5)
	      .attr("d", d3.line()
	        .x(function(d) { return x(d=>xScale(d[2])) })
	        .y(function(d) { return y(d=>yScale(d[0])) })
	        );
	        */
	});
}

