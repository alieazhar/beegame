// old collision code

            // if obj1 is to the left
            // if the position of (object 1 plus it's length and stroke size)
            //          is greater than the position of object2 plus its stroke size
            //          then it's past the left side of object 2s
            //          and then if the position of object 1 plus its length and its stroke size
            //          if that's less than object 2's right side

            
            // if (pointB[0] > pointE[0] 
            // && pointB[0] < pointF[0] 
            // && pointA[0] < pointE[0]
            // && !(pointD[1] < pointF[1])
            // && !(pointB[1] > pointG[1])
            // && !(pointB[1] < pointE[1])){
            //     obj1.isColliding[0] = true;
            //     // OBJ1 WITH RIGHT COLLISION
            //     ctx.save();
            //     ctx.beginPath();
            //     ctx.fillStyle = "rgba(255, 0, 0, 0.44)";
            //     ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
            //     ctx.fill();
            //     ctx.restore();

            //     console.log("Right collision");
            //     obj1.posX = pointE[0] - obj1.length - obj1_strokeSize;
            //     obj1.dX = 0;
            // }

            // =========

            if (((pointB[0] > pointE[0] && pointD[0] > pointG[0])
            && (Math.abs(pointB[0]-pointE[0]) < Math.abs(pointB[0]-pointE[0]) + 5))

            && (pointA[0] < pointE[0] && pointC[0] < pointG[0])

            && (!(pointA[1] < pointE[1] && pointC[1] < pointE[1]) 
            && !(pointA[1] > pointG[1] && pointC[1] > pointG[1]))
            
            // && !(pointC[1] > pointG[1] && pointA[1] < pointE[1])
            ){
                obj1.isColliding[0] = true;
                // OBJ1 WITH RIGHT COLLISION
                ctx.save();
                ctx.beginPath();
                ctx.fillStyle = "rgba(255, 0, 0, 0.44)";
                ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
                ctx.fill();
                ctx.restore();

                console.log("Right collision");
                obj1.posX = pointE[0] - obj1.length - obj1_strokeSize;
                obj1.dX = 0;
            }

            if ((pointA[0] < pointF[0] && pointC[0] < pointH[0]) 
            && (Math.abs(pointA[0]-pointF[0]) < Math.abs(pointA[0]-pointF[0]) + 5)
            
                && (pointB[0] > pointF[0] && pointD[0] > poaintH[0])

            && (!(pointA[1] < pointE[1] && pointC[1] < pointE[1]) 
            && !(pointA[1] > pointG[1] && pointC[1] > pointG[1]))

            &&!(pointC[1] > pointG[1] && pointA[1] < pointE[1]) // above


            ){
                obj1.isColliding[0] = true;
                // OBJ1 WITH LEFT COLLISION
                ctx.save();
                ctx.beginPath();
                ctx.fillStyle = "rgba(38, 255, 0, 0.44)";
                ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
                ctx.fill();
                ctx.restore();

                console.log("Left collision");
                obj1.posX = pointF[0] + obj1_strokeSize;
                obj1.dX = 0;
            }

            // =========

            
            // if ((pointA[0]< pointF[0] && pointA[0] > pointE[0] && pointB[0] > pointF[0])
            // && !(pointD[1] < pointF[1]) && !(pointB[1] > pointG[1])){
            //     obj1.isColliding[0] = true;
            //     // OBJ1 WITH LEFT COLLISION
            //     console.log("left collision");
            //     ctx.save();
            //     ctx.beginPath();
            //     ctx.fillStyle = "rgba(0, 255, 0, 0.44)";
            //     ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
            //     ctx.fill();
            //     ctx.restore();

            //     obj1.posX = pointF[0] + obj1_strokeSize;
            //     obj1.dX = 0;
            // }
            
            // if ((pointA[1] < pointG[1] && pointC[1] > pointG[1])
            // && (pointC[1] > pointG[1] && pointD[1] > pointH[1])

            // && ()

            // // && !((pointA[0] > pointE[0] && pointB[0] > pointE[0]))
            // // && !((pointA[0] < pointE[0] && pointB[0] < pointE[0]))
            // ){
            //     // OBJ1 ON BOTTOM
            //     console.log("bot collision");
            //     obj1.isColliding[1] = true;
            //     ctx.save();
            //     ctx.beginPath();
            //     ctx.fillStyle = "rgba(255, 0, 212, 0.44)";
            //     ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
            //     ctx.fill();
            //     ctx.restore();
            //     obj1.posY = pointG[1] + obj1_strokeSize;
            //     obj1.dY = 0;
            // }
            
            if ((pointC[1] > pointF[1] && pointC[1] < pointG[1])
            && (pointB[0] > pointG[0] && pointA[0] < pointF[0])
            && ((pointC[0] < pointE[0] && pointD[0] > pointF[0]) || ((pointC[0] > pointE[0] && pointD[0] < pointF[0])))){
                // OBJ1 ON TOP
                console.log("top collision");
                obj1.isColliding[1] = true;
                ctx.save();
                ctx.beginPath();
                ctx.fillStyle = "rgba(255, 191, 0, 0.44)";
                ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
                ctx.fill();
                ctx.restore();
                obj1.posY = pointF[1] - obj1.height - obj1_strokeSize;
                obj1.dY = 0;
            }



            // if (obj1.posX + obj1.length + obj1_strokeSize > obj2.posX + obj2_strokeSize 
            //     && obj2.posX + obj2.length + obj2_strokeSize > obj1.posX + obj1_strokeSize){
            //     results[0] = 1;
            // }

            // if (obj1.posY + obj1.height + obj1_strokeSize > obj2.posY + obj2_strokeSize 
            //     && obj2.posY + obxj2.height + obj2_strokeSize > obj1.posY + obj1_strokeSize){
            //     results[1] = 1;
            // }


            // if (results[0] == 1 && results[1] == 1){
            //     debugCTX.fillText("XY COLLISION DETECTED!", 0, 40);
            //     ctx.save();
            //     ctx.fillStyle = "rgba(255, 0, 0, 0.44)";
            //     ctx.rect(obj1.posX, obj1.posY, obj1.length, obj1.height);
            //     ctx.fill();
            //     ctx.restore();

            //     obj1.dX = 0;
            //     obj1.dY = 0;


            // }
