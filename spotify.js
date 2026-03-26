function selectDirector(director){

    if(director == "Arijith Singh"){

        document.getElementById("playlist").innerHTML = `
        <h3 style="color: white; text-align: center;">Choose Playlist</h3>
        <button onclick="selectPlaylist('Aashiqui 2')">Aashiqui 2</button>
        <button onclick="selectPlaylist('Ultimate Love Songs')">Ultimate Love Songs</button>
        <button onclick="selectPlaylist('SHIVAAY')">SHIVAAY</button>
        <button onclick="selectPlaylist('Kabir Singh')">Kabir Singh</button>
        `;

    }

    else if(director == "ARR"){

        document.getElementById("playlist").innerHTML = `
        <h3 style="color: white; text-align: center;">Choose Playlist</h3>
        <button onclick="selectPlaylist('roja')">Roja</button>
        <button onclick="selectPlaylist('Thug Life')">Thug Life</button>
        <button onclick="selectPlaylist('Vinnaithaandi Varuvaayaa')">Vinnaithaandi Varuvaayaa</button>
        <button onclick="selectPlaylist('I')">I</button>
        `;

    }

    else if(director == "yuvan"){

        document.getElementById("playlist").innerHTML = `
        <h3 style="color: white; text-align: center;">Choose Playlist</h3>
        <button onclick="selectPlaylist('Avan Ivan')">Avan Ivan</button>
        <button onclick="selectPlaylist('Paayum Puli')">Paayum Puli</button>
        <button onclick="selectPlaylist('Manmadhan')">Manmadhan</button>
        <button onclick="selectPlaylist('Dheena')">Dheena</button>
        `;
    }
    else if(director == "Sid Sriram"){
        document.getElementById("playlist").innerHTML =`
        <h3 style="color: white; text-align: center;">Choose Playlist</h3>
        <button onclick="selectPlaylist('Maruvaarthai')">Maruvaarthai</button>
        <button onclick="selectPlaylist('Unna Ninachi')">Unna Ninachi</button>
        <button onclick="selectPlaylist('Yen ennai pirinthai')">Yen ennai pirinthai</button>
        <button onclick="selectPlaylist('Tharaame')">Tharaame</button>
        `;
    }
}


function selectPlaylist(list){

    if(list == "Aashiqui 2"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;"> TUM HI HO</P>
        <audio controls>
        <source src="Tum Hi Ho.mp3">
        </audio>
        `;

    }
    else if(list == "Aashiqui 2"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;"> mere aashiqui</P>
        <audio controls>
        <source src="Tum Hi Ho.mp3">
        </audio>
        `;

    }

    else if(list =="Ultimate Love Songs"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Darkhaast</P>
        <audio controls>
        <source src="Tum Hi Ho.mp3">
        </audio>
        `;

    }

    else if(list =="SHIVAAY"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Bolo Har Har</P>
        <audio controls>
        <source src="Tum Hi Ho.mp3">
        </audio>
        `;

    }
     else if(list =="Kabir Singh"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Tera Ban Janunga</P>
        <audio controls>
        <source src="Tum Hi Ho.mp3">
        </audio>
        `;

     }
      else if(list == "roja"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;"> Chinna Chinna asai</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }   
      else if(list == "Thug Life"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Muthu Mzhai</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      } 
      else if(list == "Vinnaithaandi Varuvaayaa"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;"> Anbil Avan</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }   
      else if(list == "Paayum Puli"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Ennodu Nee Irundhaal</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
     else if(list == "Avan Ivan"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Ennodu Nee Irundhaal</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
    else if(list == "Manmadhan"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Ennodu Nee Irundhaal</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
    else if(list == "Dheena"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Ennodu Nee Irundhaal</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
    else if(list == "Tharaame"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Tharaame</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
       else if(list == "Maruvaarthai"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Maruvaarthai</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }    
       else if(list == "Unna Ninachi"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Unna Ninachi</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
       else if(list == "Yen ennai pirinthai"){

        document.getElementById("songs").innerHTML = `
        <p style="color: white;">Yen ennai pirinthai</P>
        <audio controls>
        <source src="Chinna-Chinna-Asai.mp3">
        </audio>
        `;
      }     
 


}