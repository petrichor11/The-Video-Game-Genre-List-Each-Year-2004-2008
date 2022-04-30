function CreateLine(year,genre)
{
      var lineSvg = d3.select("svg.line");
      var lineWidth = lineSvg.node().clientWidth;
      var lineHeight = lineSvg.node().clientHeight;
        wPadding = lineWidth*.15
        hPadding = lineHeight*.15

          d3.csv('/data/video_games.csv', d3.autoType).then(data => {
            //console.log(data);

            years = [2004,2005,2006,2007,2008]

            var data_filter = years.map(function(year_curr){
                return d3.sum(data.filter(function(d){ return d.Year == year_curr&&d["Genres"].includes(genre)}),d=>d["Metrics.Sales"]);
            });

            //console.log("data_filter");
            console.log(data_filter);
        
            var xScale = d3.scaleTime().domain([(d3.min(years)-1),(d3.max(years)+1)]).range([wPadding, (lineWidth-wPadding)]),
                yScale = d3.scaleLinear().domain([0,d3.max(data_filter)*1.2]).range([lineHeight-hPadding, hPadding]);
        
            lineSvg.selectAll("g").remove();

            var g = lineSvg.append("g")
                    .attr('x',lineWidth/2+wPadding).attr('y',lineHeight/2+hPadding);
        
        
            g.append('text')
               .attr('x', lineWidth/2)
               .attr('y', lineHeight/10)
               .attr('text-anchor', 'middle')
               //.style('font-family', 'Helvetica')
               .style('font-size', `${hPadding/4}px`)
               .text('Sales of '+genre+' Genre')
               .attr("fill","grey");
        
            //X label
            g.append('text')
                .attr('x', lineWidth/2)
                .attr('y', lineHeight-hPadding/2)
        
                .attr('text-anchor', 'middle')
                //.style('font-family', 'Helvetica')
                .style('font-size', 12)
                .text('Year')
                .attr("fill","grey");
                
            //Y label
/*            g.append('text')
                .attr('transform', 'translate('+padding/2+',' + lineHeight/2 + ')rotate(-90)')
        
                .attr('text-anchor', 'middle')
                .style('font-family', 'Helvetica')
                .style('font-size', 12)
                .text('Gross Sales');*/
        
            g.append("g")
             .attr("transform", "translate(0," + (lineHeight-hPadding) + ")")
             .call(d3.axisBottom(xScale).tickValues(years).tickFormat(d3.format("d")))
              .selectAll("text")
             .attr("fill","grey");
                
            g.append("g")
            .attr("transform", "translate("+wPadding+",0)")
             .call(d3.axisLeft(yScale))
             .selectAll("text")
             .attr("fill","grey");
        
            g.append('g')
                .selectAll("dot")
                .data(data_filter)
                //.data()
                .enter()
                .append("circle")
                .attr("cx", function (d,i) { return xScale(years[i]); } )
                .attr("cy", function (d) { return yScale(d); } )
                .attr("r", 3)
                .attr("transform","translate("+wPadding*.04+",0)")
                //.attr("transform", "translate(" + 100 + "," + 100 + ")")
                .style("fill", "red");
        
        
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
                .style("fill", "black");
        
        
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
                .style("stroke", "red")
                .attr("transform","translate("+wPadding*.04+",0)")
                .style("stroke-width", wPadding*0.04);
                
            g.append("path")
                .datum(data_filter)
                //.datum() 
                .attr("class", "line") 
                //.attr("transform", "translate(" + 100 + "," + 100 + ")")
                .attr("d", line)
                .style("fill", "none")
                .style("stroke", "black")
                .style("stroke-width", wPadding*0.04);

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
                .style("stroke", "black");
        
          });
}