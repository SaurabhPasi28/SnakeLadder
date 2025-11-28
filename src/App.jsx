function App() {

  const cells=[];
  let num=100;

  for(let row=0;row<10; row++){
    if(row%2==0){
      for(let col=0;col<10;col++){
        cells.push({num});
        num--;
      }
    }
    else{
      for(let col=0;col<10;col++){
        num++;
        cells.push({num});
      }
        
    }
    num=num-10;
  }

  return (
      <div className=" w-fit h-fit  p-8 border-2 grid grid-cols-10 grid-rows-10">
          {cells.map(({num}) => {
            const isRed =  num%2 != 0;
            return (
              <div key={num}
                className={`w-14 h-14 m-0 p-0 flex items-center text-black justify-center ${isRed ? "bg-red-500" : "bg-white"}`}
              >
                {num}
              </div>
            );
          })}
        </div>
      
  )
}

export default App