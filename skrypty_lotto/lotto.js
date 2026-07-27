$(document).ready(()=>{
	let wartosc;
	let tablica = [];
	let flaga = 1;
	let nazwy = ["jeden","dwa","trzy","cztery","piec","szesc","siedem","osiem","dziewiec","dziesiec","jedynascie","dwanascie","trzynascie","czternascie","pietnascie","szesnascie","siedemnascie","osiemnascie","dziewietnascie","dwadziescia","dwajeden","dwadwa","dwatrzy","dwacztery","dwapiec","dwaszesc","dwasiedem","dwaosiem","dwadziewiec","trzydziesci","trzyjeden","trzydwa","trzytrzy","trzycztery","trzypiec","trzyszesc","trzysiedem","trzyosiem","trzydziewiec","czterdziesci","czteryjeden","czterydwa","czterytrzy","czterycztery","czterypiec","czteryszesc","czterysiedem","czteryosiem","czterydziewiec","piecdziesiat","piecjeden","piecdwa","piectrzy","pieccztery","piecpiec","piecszesc","piecsiedem","piecosiem","piecdziewiec","szescdziesiat","szescjeden","szescdwa","szesctrzy","szesccztery","szescpiec","szescszesc","szescsiedem","szescosiem","szescdziewiec","siedemdziesiat","siedemjeden","siedemdwa","siedemtrzy","siedemcztery","siedempiec","siedemszesc","siedemsiedem","siedemosiem","siedemdziewiec","osiemdziesiat","osiemjeden","osiemdwa","osiemtrzy","osiemcztery","osiempiec","osiemszesc","osiemsiedem","osiemosiem","osiemdziewiec","dziewiedziesiat","dziewiecjeden","dziewiecdwa","dziewiectrzy","dziewieccztery","dziewiecpiec","dziewiecszesc","dziewiecsiedem","dziewiecosiem","dziewiecdziewiec","sto"];
	
	function ktore(){
		switch(flaga){
			case 1: $("#pierwsza").html("<li><b>"+wartosc+"</b></li>"); flaga++; tablica[0] = wartosc; break;
			case 2: $("#druga").html("<li><b>"+wartosc+"</b></li>"); flaga++; tablica[1] = wartosc; break;
			case 3: $("#trzecia").html("<li><b>"+wartosc+"</b></li>"); flaga++; tablica[2] = wartosc; break;
			case 4: $("#czwarta").html("<li><b>"+wartosc+"</b></li>"); flaga++; tablica[3] = wartosc; break;
			case 5: $("#piata").html("<li><b>"+wartosc+"</b></li>"); flaga = 1; tablica[4] = wartosc; $(".przycisk").attr("disabled",true).removeClass("dodaj"); $("#zatwierdz").attr("disabled",false).addClass("dodaj");
		}
	}
	
	function przyciski(nazwy){
		$("#"+nazwy).click(()=>{
			wartosc = document.getElementById(nazwy).value;
			ktore();
		});
	}
	
	for(let i=0;i<100;i++){
		przyciski(nazwy[i]);
	}
	
	$("#zatwierdz").click(()=>{
		let wybor = confirm("Czy na pewno chcesz zapisać wybrane liczby?");
		
		if(wybor == true){
			$("#zatwierdz").attr("disabled",true).removeClass("dodaj"); $("#wyniki").fadeIn(900).addClass("dodaj");
		}else{
			$("#zatwierdz").attr("disabled",true).removeClass("dodaj"); $(".przycisk").attr("disabled",false).addClass("dodaj"); $("#pierwsza").html("<li>-</li>"); $("#druga").html("<li>-</li>"); $("#trzecia").html("<li>-</li>"); $("#czwarta").html("<li>-</li>"); $("#piata").html("<li>-</li>");
		}
	});
	
	$("#wyniki").click(()=>{
		$("#wyniki").attr("disabled",true).removeClass("dodaj");
		let numer_jeden = Math.floor((Math.random()*100)+1);
		$("#jakie_wyniki").fadeIn(900);
		$("#numer_jeden").text(numer_jeden+", ");
		$("#numer_jeden").delay(500).fadeIn(1000);
		$("#kula_jeden").html("<span class='wyrownaj'>"+numer_jeden+"</span>");
		$("#kula_jeden").delay(500).fadeIn(1000);
		
		let numer_dwa = Math.floor((Math.random()*100)+1);
		$("#numer_dwa").text(numer_dwa+", ");
		$("#numer_dwa").delay(1500).fadeIn(2000);
		$("#kula_dwa").html("<span class='wyrownaj'>"+numer_dwa+"</span>");
		$("#kula_dwa").delay(1500).fadeIn(2000);
		
		let numer_trzy = Math.floor((Math.random()*100)+1);
		$("#numer_trzy").text(numer_trzy+", ");
		$("#numer_trzy").delay(2500).fadeIn(3000);
		$("#kula_trzy").html("<span class='wyrownaj'>"+numer_trzy+"</span>");
		$("#kula_trzy").delay(2500).fadeIn(3000);
		
		let numer_cztery = Math.floor((Math.random()*100)+1);
		$("#numer_cztery").text(numer_cztery+", ");
		$("#numer_cztery").delay(3500).fadeIn(4000);
		$("#kula_cztery").html("<span class='wyrownaj'>"+numer_cztery+"</span>");
		$("#kula_cztery").delay(3500).fadeIn(4000);
		
		let numer_piec = Math.floor((Math.random()*100)+1);
		$("#numer_piec").text(numer_piec);
		$("#numer_piec").delay(4000).fadeIn(5000);
		$("#kula_piec").html("<span class='wyrownaj'>"+numer_piec+"</span>");
		$("#kula_piec").delay(4000).fadeIn(5000);
		
		let wygrana = 0;
		
		if(numer_jeden == tablica[0]){wygrana++;}
		if(numer_dwa == tablica[1]){wygrana++;}
		if(numer_trzy == tablica[2]){wygrana++;}
		if(numer_cztery == tablica[3]){wygrana++;}
		if(numer_piec == tablica[4]){wygrana++;}
		
		switch(wygrana){
			case 0: setTimeout(()=>{alert("Nie trafiłeś żadnej liczby z wylosowanych.");},9000); break;
			case 1: setTimeout(()=>{alert("Super. Trafiłeś jedną liczbę z wylosowanych, wygrywasz 250 tysięcy złotych!");},9000); break;
			case 2: setTimeout(()=>{alert("Gratulacje! Trafiłeś dwie liczby z wylosowanych, wygrywasz milion złotych!");},9000); break;
			case 3: setTimeout(()=>{alert("Świetnie!! Trafiłeś trzy liczby z wylosowanych, wygrywasz 50 milionów złotych!");},9000); break;
			case 4: setTimeout(()=>{alert("Niesamowite!!! Trafiłeś cztery liczby z wylosowanych, wygrywasz 250 milionów złotych!");},9000); break;
			case 5: setTimeout(()=>{alert("Rozbiłeś bank!!! Trafiłeś wszystkie pięć liczb! Wygrałeś 500 milionów złotych!");},9000);
		}
	});
});