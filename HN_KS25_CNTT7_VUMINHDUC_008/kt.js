let teamPokemons = [
    {id : "P01", name: "Pikachu", type: "Electric", level: 20, hp: 20 }, 
    {id : "P02", name: "Charizard", type: "Fire", level: 30, hp: 100}, 
    {id : "P03", name: "Rayquazard" , type: "Grass", level: 80, hp: 200}, 
    {id : "P04", name: "Arceus", type: "Psychic", level: 100, hp: 500}, 
]; 

const createPokemon = () => {
    let id = prompt("Mời nhập id "); 
    if (!id) alert("ID không hợp lệ, vui lòng chọn ID khác");
    if (teamPokemons.some(pokemon => pokemon.id.toLowerCase() === id.toLowerCase()))
    alert("ID đã tồn tại");
     
    
    let name = prompt("Nhập tên:");
    if (!name) alert("Tên không hợp lệ");
    if (teamPokemons.some(pokemon => pokemon.name.toLowercase() === name.toLowerCase())) 
        alert("Tên đã tồn tại"); 
  
    let level = +prompt("Mời nhập level ( 1-100"); 
    if(!isInterger(level) || level < 0 && level > 100){
    alert("Level không hợp lệ vui lòng nhập lại"); 
    } 

    let hp = +prompt("Mời nhập chỉ số Hp"); 
    if(!isNaN(hp) || hp < 0){
    alert("Hp không hợp lệ vui lòng nhập lại");
    } 
    let type = prompt("Mời nhập type"); 
    if(type !== "Electric" && type !== "Fire" && type !== "Water" && type !== "Grass" && type !== "Psychic" && type !== "Normal"){
        alert("Type không hợp lệ vui lòng nhập lại"); 
    }

    let newPokemon = {
        id : id , 
        name: name, 
        level: level, 
        hp: hp, 
        type: type, 
    }
    teamPokemons.push(newPokemon); 

}



const deletePokemon = () => {
            
            const name = prompt("Enter name to delete:"); 
            const initialLength = teamPokemons.length;

            teamPokemons = teamPokemons.filter(s => s.name !== name );  

            if (teamPokemons.length === initialLength) {
                alert("Pokemon không tìm thấy");
            } else {
                alert("Xóa pokemon thành công");
                console.table(students);
               
            }
            alert("Xóa Pokemon thành công");  
        } 
        
     
    const ViewPokemon = (teamPokemons) => {
            let output = "Danh Sách: \n"
            teamPokemons.forEach(pokemon => {
                output += `|ID: ${pokemon.id} |Name: ${pokemon.name} |AGE: ${pokemon.type} |GPA: ${pokemon.level} |Status: ${pokemon.hp} |\n`; 
            });
            alert(output); 
 }
 
 const pokemonArrange = () => {
  let sortedPokemons = teamPokemons.sort((a, b) => a.level - b.level);  
  console.log(sortedPokemons); 
 let increasePokemons = teamPokemons.sort((a, b) => b.level - a.level);  
        console.log(increasePokemons); 

 }
 
const updatePokemon = (findName) => {
            let pokemonUpdate = teamPokemons.find(pokemon => pokemon.name === findName);
            if (!pokemonUpdate) alert("Không tìm thấy pokemon");
            
            let newLevel = +prompt(`Mời nhập level mới: (${pokemonUpdate.level}): `); 
            if (!isInterger(newLevel) || newLevel <= 0 && newLevel > 100) 
                alert("Tên không hợp lệ!!!");
            let newHp = Number(prompt(`Mời nhập hp mới: (${pokemonUpdate.hp}): `));
            if (newHp <= 0) 
                alert("Hp không hop le");
  
            pokemonUpdate.level = newLevel;
            pokemonUpdate.hp = newHp; 
        }




       


let choice;
        while (choice !== 10) {
            choice = Number(prompt(`
        1. Thêm Pokemon
        2. Xóa Pokemon
        3. Hiển thị danh sách đội hình 
        4. Cập nhật thông tin Pokemon
        5. Tìm Pokemon
        6. Lọc Pokemon theo hệ 
        7. Tính tổng sức mạnh đội hình 
        8. Sắp xếp đội hình theo cấp độ 
        9. Kiểm tra độ cân bằng đội hình 
        10. Thoát 
        `));
            switch (choice) {
                case 1:
                    {
                        createPokemon(); 
                        break;
                    }
                case 2: {
                   
                    deletePokemon();  
                    break;
                }
                case 3: {
                   ViewPokemon(teamPokemons); 
                    break;
                }
                case 4: {
                  let findName = prompt("Nhập tên muốn tìm"); 
                  updatePokemon(findName); 
                    break; 
                }
                case 5: {
                    
                    
                    break;
                }
                case 6:
                case 7:
                case 8:
                    pokemonArrange(teamPokemons); 
                    break;
                case 9:
                  
                    break;

                    case 10: 
                 alert("Đã thoát case"); 
                    break; 
                default:
                    alert("Lựa chọn không hợp lệ");
                    break;
            }
        }
   