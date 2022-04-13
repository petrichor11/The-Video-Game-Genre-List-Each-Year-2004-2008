function CreateSlope()
{
	var slope = d3.select(".slope");
	var slopeWidth = slope.node().clientWidth;
	var slopeHeight = slope.node().clientHeight;

	slope.append('circle')
	    .attr('cx', slopeWidth/2)
	    .attr('cy', slopeHeight/2)
	    .attr('r',10)
	    .style('fill', 'peachpuff')
	    .style('stroke','black');  
}

