let Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite,
    Mouse = Matter.Mouse,
    MouseConstraint = Matter.MouseConstraint;


let engine = Engine.create(); // Controll


// create a renderer 
let render = Render.create({
    element: document.body,
    engine: engine,
    options:{
        background:'#f0f0f0',
        wireframes:false,
        width:800,
        height:600
    }
});

// create two boxes and a ground
var boxA = Bodies.rectangle(400, 200, 80, 80);//X,Y,Width,Height
var boxB = Bodies.rectangle(450, 50, 80, 80);
var boxC = Bodies.rectangle(450, 50, 80, 80);
var ground = Bodies.rectangle(400, 610, 810, 60, { isStatic: true });


// add all of the bodies to the world
Composite.add(engine.world, [boxA, boxB, boxC, ground]);


let mouse = Mouse.create(render.canvas);

let mouseConstraint =  MouseConstraint.create(engine,{
    mouse:mouse,
    constraint:{
        render:{
            visible:false
        }
    }
    
})

Composite.add(engine.world, mouseConstraint)

// run the renderer
Render.run(render);

// create runner
var runner = Runner.create();

// run the engine
Runner.run(runner, engine);
