function CreateLine(year,genre)
{
      var lineSvg = d3.select("svg.line");
      var lineWidth = lineSvg.node().clientWidth;
      var lineHeight = lineSvg.node().clientHeight;
      var padding = lineHeight/10;

          d3.csv('/data/video_games.csv', d3.autoType).then(data => {
            //console.log(data);

            years = [2004,2005,2006,2007,2008]

            var data_filter = years.map(function(year_curr){
                return d3.sum(data.filter(function(d){ return d.Year == year_curr&&d["Genres"].includes(genre)}),d=>d["Metrics.Sales"]);
            });

            //console.log("data_filter");
            console.log(data_filter);
        
            var xScale = d3.scaleTime().domain([d3.min(years),d3.max(years)]).range([padding*1.5, (lineWidth-padding)]),
                yScale = d3.scaleLinear().domain([0,d3.max(data_filter)*1.2]).range([lineHeight-padding, padding]);
        
            lineSvg.selectAll("g").remove();

            var g = lineSvg.append("g")
                    .attr('x',lineWidth/2+padding).attr('y',lineHeight/2+padding);
        
        
            g.append('text')
               .attr('x', lineWidth/2)
               .attr('y', padding)
               .attr('text-anchor', 'middle')
               .style('font-family', 'Helvetica')
               .style('font-size', 20)
               .text('Sales of '+genre+' Genre');
        
            //X label
            g.append('text')
                .attr('x', lineWidth/2)
                .attr('y', lineHeight-padding/4)
        
                .attr('text-anchor', 'middle')
                .style('font-family', 'Helvetica')
                .style('font-size', 12)
                .text('Year');
                
            //Y label
            g.append('text')
                .attr('transform', 'translate('+padding/2+',' + lineHeight/2 + ')rotate(-90)')
        
                .attr('text-anchor', 'middle')
                .style('font-family', 'Helvetica')
                .style('font-size', 12)
                .text('Gross Sales');
        
            g.append("g")
             .attr("transform", "translate(0," + (lineHeight-padding) + ")")
             .call(d3.axisBottom(xScale));
                
            g.append("g")
            .attr("transform", "translate("+padding*1.5+",0)")
             .call(d3.axisLeft(yScale));
        
        
        
        
            g.append('g')
                .selectAll("dot")
                .data(data_filter)
                //.data()
                .enter()
                .append("circle")
                .attr("cx", function (d,i) { return xScale(years[i]); } )
                .attr("cy", function (d) { return yScale(d); } )
                .attr("r", 3)
                //.attr("transform", "translate(" + 100 + "," + 100 + ")")
                .style("fill", "#CC0000");
        
        
            var line = d3.line()
                         .x(function(d,i) { return xScale(years[i]); }) 
                         .y(function(d) { return yScale(d); }) 
                         .curve(d3.curveMonotoneX)
                
            g.append("path")
                .datum(data_filter)
                //.datum() 
                .attr("class", "line") 
                //.attr("transform", "translate(" + 100 + "," + 100 + ")")
                .attr("d", line)
                .style("fill", "none")
                .style("stroke", "#CC0000")
                .style("stroke-width", "2");
        
          });
}