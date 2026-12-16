// ФИО, профессия
const textSurname = document.getElementById("surname").textContent;
const textName = document.getElementById("name").textContent;
const textProfession = document.getElementById("profession").textContent;

// Контакты
const textContacts = document.getElementById("contacts").textContent;
const textContacts1 = document.getElementById("contacts1").textContent;
const textContacts2 = document.getElementById("contacts2").textContent;
const textContacts3 = document.getElementById("contacts3").textContent;

// О Себе
const textAbout = document.getElementById("about").textContent;
const textAboutBottom = document.getElementById("about-bottom").textContent;

// Навыки
const textSkills = document.getElementById("skills").textContent;
const textSkills1 = document.getElementById("skills1").textContent;
const textSkills2 = document.getElementById("skills2").textContent;
const textSkills3 = document.getElementById("skills3").textContent;
const textSkills4 = document.getElementById("skills4").textContent;
const textSkills5 = document.getElementById("skills5").textContent;
const textSkills6 = document.getElementById("skills6").textContent;

// Качества
const textQualities = document.getElementById("qualities").textContent;
const textQualities1 = document.getElementById("qualities1").textContent;
const textQualities2 = document.getElementById("qualities2").textContent;
const textQualities3 = document.getElementById("qualities3").textContent;

// Опыт работы
const textExperience = document.getElementById("experience").textContent;
// Первая организация
const textOrganizationName1 = document.getElementById("organization-name1").textContent;
const textOrganizationDate1 = document.getElementById("organization-date1").textContent; 
const textProfession1 = document.getElementById("profession1").textContent; 
const textProfessionList1 = document.getElementById("list1").textContent; 
const textProfessionList2 = document.getElementById("list2").textContent; 
const textProfessionList3 = document.getElementById("list3").textContent; 
const textProfessionList4 = document.getElementById("list4").textContent; 
const textProfessionList5 = document.getElementById("list5").textContent; 
// Вторая организация
// const textOrganizationName2 = document.getElementById("organization-name2").textContent; 
// const textOrganizationDate2 = document.getElementById("organization-date2").textContent; 
// const textProfession2 = document.getElementById("profession2").textContent; 
// const textProfessionList6 = document.getElementById("list6").textContent; 
// const textProfessionList7 = document.getElementById("list7").textContent; 
// Третья организация
const textOrganizationName3 = document.getElementById("organization-name3").textContent; 
const textOrganizationDate3 = document.getElementById("organization-date3").textContent; 
const textProfession3 = document.getElementById("profession3").textContent; 
const textProfessionList8 = document.getElementById("list8").textContent; 
const textProfessionList9 = document.getElementById("list9").textContent; 
const textProfessionList10 = document.getElementById("list10").textContent; 

// Образование
const textEducation = document.getElementById("education").textContent;
const textEducationName = document.getElementById("education-name").textContent;
const textEducationDate = document.getElementById("education-date").textContent;
const textEducationSpecialist = document.getElementById("education-specialist").textContent;

// Курсы
const textCourse = document.getElementById("course").textContent;
const textCourseName = document.getElementById("course-name").textContent;
const textCourseName1 = document.getElementById("course-name1").textContent;
const textCourseName2 = document.getElementById("course-name2").textContent;
const textCourseName3 = document.getElementById("course-name3").textContent;
const textCourseName4 = document.getElementById("course-name4").textContent;

// Дополнительно
const textAdditionally = document.getElementById("additionally").textContent;
const textAdditionally1 = document.getElementById("additionally1").textContent;
const textAdditionally2 = document.getElementById("additionally2").textContent;

// взять все элементы <p> и убрать в них текст
const paragraphs = document.querySelectorAll('p');
for (let i = 0; i < paragraphs.length; i++) {
	paragraphs[i].innerHTML = "";
}

// взять все элементы с классом  .img-wrapper и сделать их прозрачными
const imgWrapper = document.querySelectorAll(".img-wrapper");
for (let i = 0; i < imgWrapper.length; i++) {
	imgWrapper[i].style.opacity = 0;
}

// взять все элементы с классом  .line, .line-green и сделать ширину равной 0%
const line = document.querySelectorAll(".line, .line-green");
for (let i = 0; i < line.length; i++) {
	line[i].style.width = "0%";
}

const speed = 21; // Скорость эффекта в миллисекундах Левой стороны
const speedRight = 15; // Скорость эффекта в миллисекундах Правой стороны

// Массив ID элементов <p> и массив переменных c их текстовым содержимым по Левой части резюме
const arrayBlocks = [
	"name"	, "profession",		
	"contacts"	, "contacts1",		"contacts2",	"contacts3",	
	"about",	"about-bottom",		
	"skills",	"skills1", "skills2", "skills3", "skills4", "skills5", "skills6", 
	"qualities", "qualities1", "qualities2", "qualities3"
];
const arrayTexts = [
	textName, textProfession,	
	textContacts, textContacts1,	textContacts2, 	textContacts3,	
	textAbout, 	textAboutBottom,	
	textSkills,	textSkills1, textSkills2, textSkills3, textSkills4, textSkills5, textSkills6, 
	textQualities, textQualities1, textQualities2, textQualities3
];

// Массив ID элементов <p> и массив переменных c их текстовым содержимым по Правой части резюме
const arrayBlocksRight = [
	"organization-name1", "organization-date1", "profession1",
	"list1", "list2", "list3", "list4", "list5", 
	//"organization-name2", "organization-date2", "profession2",
	//"list6", "list7",
	"organization-name3", "organization-date3", "profession3",
	"list8", "list9", "list10",
	"education", "education-name", "education-date", "education-specialist",
	"course", "course-name", "course-name1", "course-name2", "course-name3", "course-name4",
	"additionally", "additionally1", "additionally2"
];
const arrayTextsRight = [
	textOrganizationName1, textOrganizationDate1, textProfession1,
	textProfessionList1, textProfessionList2, textProfessionList3, textProfessionList4, textProfessionList5, 
	//textOrganizationName2, textOrganizationDate2, textProfession2,
	//textProfessionList6, textProfessionList7,
	textOrganizationName3, textOrganizationDate3, textProfession3,
	textProfessionList8, textProfessionList9, textProfessionList10,
	textEducation, textEducationName, textEducationDate, textEducationSpecialist,
	textCourse, textCourseName, textCourseName1, textCourseName2, textCourseName3, textCourseName4,
	textAdditionally, textAdditionally1, textAdditionally2
];

// Массив ID элементов <p> и массив переменных c их текстовым содержимым в Мобильной части резюме
const arrayBlocksMobile = [
	"name"	, "profession", "experience",
	"organization-name1", "organization-date1", "profession1",
	"list1", "list2", "list3", "list4", "list5",
	"organization-name3", "organization-date3", "profession3",
	"list8", "list9", "list10",
	"education", "education-name", "education-date", "education-specialist",
	"course", "course-name", "course-name1", "course-name2", "course-name3", "course-name4",
	"additionally", "additionally1", "additionally2",
	"contacts"	, "contacts1",		"contacts2",	"contacts3",	
	"about",	"about-bottom",		
	"skills",	"skills1", "skills2", "skills3", "skills4", "skills5", "skills6", 
	"qualities", "qualities1", "qualities2", "qualities3",
];
const arrayTextsMobile = [
	textName, textProfession, textExperience,
	textOrganizationName1, textOrganizationDate1, textProfession1,
	textProfessionList1, textProfessionList2, textProfessionList3, textProfessionList4, textProfessionList5,
	textOrganizationName3, textOrganizationDate3, textProfession3,
	textProfessionList8, textProfessionList9, textProfessionList10,
	textEducation, textEducationName, textEducationDate, textEducationSpecialist,
	textCourse, textCourseName, textCourseName1, textCourseName2, textCourseName3, textCourseName4,
	textAdditionally, textAdditionally1, textAdditionally2,
	textContacts, textContacts1,	textContacts2, 	textContacts3,	
	textAbout, 	textAboutBottom,	
	textSkills,	textSkills1, textSkills2, textSkills3, textSkills4, textSkills5, textSkills6, 
	textQualities, textQualities1, textQualities2, textQualities3,
];

// Куски целого предложения, разбитого на 8 частей
const startText1 = document.getElementById("startText1").textContent;
const startText2 = document.getElementById("startText2").textContent;
const startText3 = document.getElementById("startText3").textContent;
const startText4 = document.getElementById("startText4").textContent;
const startText5 = document.getElementById("startText5").textContent;
const startText6 = document.getElementById("startText6").textContent;
const startText7 = document.getElementById("startText7").textContent;
const startText8 = document.getElementById("startText8").textContent;

// Массив ID элементов <div> и массив переменных c их текстовым содержимым на начальном раздвижном экране
const arrayBlocksStart = ["startText1", "startText2", "startText3", "startText4", "startText5", "startText6", "startText7", "startText8"];
const arrayTextsStart = [startText1, startText2, startText3, startText4, startText5, startText6, startText7, startText8];



let functionIndex = 0; // Переменная для подсчёта количества итераций у функции typeWriter, которая отвечает за написание резюме по Левой его части
let functionIndexRight = 0; // Переменная для подсчёта количества итераций у функции typeWriter2, которая отвечает за написание резюме по Правой его части
let functionIndexStart = 0; 
let functionIndexMobile = 0; // Переменная для подсчёта количества итераций у функции typeWriterMobile, которая отвечает за написание резюме в Мобильной его части его части


// Побуквенный вывод с рекурсивным вызовом каждого элемента массива по Левой части. Вызывается в конце JS кода, как начало запуска всего кода
function typeWriter(textID, txt, i = 0) {
	if (i < txt.length) {
		textID.innerHTML += txt.charAt(i); // Добавляем символ
		i++;
		setTimeout(typeWriter, speed, textID, txt, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
		if (functionIndex < arrayBlocks.length) {
			typeWriter(document.getElementById(arrayBlocks[functionIndex]), arrayTexts[functionIndex]);	
		}
		functionIndex++;
		if (functionIndex == 3) {
			circleWriter(document.getElementById("circle1"));
			circleWriter(document.getElementById("check1"));
			circleWriter(document.getElementById("check2"));
			circleWriter(document.getElementById("check3"));
			typeWriter2(document.getElementById("experience"), textExperience); // начало показа правой стороны резюме
			circleWriter(document.getElementById("circle5"));
		}
		if (functionIndex == 6) {
			lineWriter(document.getElementById("line1"));
			circleWriter(document.getElementById("circle2"));
		}
		if (functionIndex == 9) {
			lineWriter(document.getElementById("line2"));
			circleWriter(document.getElementById("circle3"));
		}
		if (functionIndex == 10) {
			circleWriter(document.getElementById("skillsCheckmark1"));
		}
		if (functionIndex == 11) {
			circleWriter(document.getElementById("skillsCheckmark2"));
		}
		if (functionIndex == 12) {
			circleWriter(document.getElementById("skillsCheckmark3"));
		}
		if (functionIndex == 13) {
			circleWriter(document.getElementById("skillsCheckmark4"));
		}
		if (functionIndex == 14) {
			circleWriter(document.getElementById("skillsCheckmark5"));
		}
		if (functionIndex == 15) {
			circleWriter(document.getElementById("skillsCheckmark6"));
			lineWriter(document.getElementById("line3"));
			circleWriter(document.getElementById("circle4"));
		}
		if (functionIndex == 16) {
			circleWriter(document.getElementById("qualitiesCheckmark1"));
		}
		if (functionIndex == 17) {
			circleWriter(document.getElementById("qualitiesCheckmark2"));
		}
		if (functionIndex == 18) {
			circleWriter(document.getElementById("qualitiesCheckmark3"));
		}
		
		// console.log(functionIndex);
	}
}

// Побуквенный вывод с рекурсивным вызовом каждого элемента массива по Левой части. Вызывается в первой функции typeWriter
function typeWriter2(textID, txt, i = 0) {
	if (i < txt.length ) {
		textID.innerHTML += txt.charAt(i); // Добавляем символ
		i++;
		setTimeout(typeWriter2, speedRight, textID, txt, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
		if (functionIndexRight < arrayBlocksRight.length) {
			typeWriter2(document.getElementById(arrayBlocksRight[functionIndexRight]), arrayTextsRight[functionIndexRight]);	
		}
		if (functionIndexRight == 3) {
			circleWriter(document.getElementById("professionCheckmark1"));
		}
		if (functionIndexRight == 4) {
			circleWriter(document.getElementById("professionCheckmark2"));
		}
		if (functionIndexRight == 5) {
			circleWriter(document.getElementById("professionCheckmark3"));
		}
		if (functionIndexRight == 6) {
			circleWriter(document.getElementById("professionCheckmark4"));
		}
		if (functionIndexRight == 7) {
			circleWriter(document.getElementById("professionCheckmark5"));
		}
		// if (functionIndexRight == 11) {
		// 	circleWriter(document.getElementById("professionCheckmark6"));
		// }
		// if (functionIndexRight == 12) {
		// 	circleWriter(document.getElementById("professionCheckmark7"));
		// }
		if (functionIndexRight == 11) { //16
			circleWriter(document.getElementById("professionCheckmark8"));
		}
		if (functionIndexRight == 12) { //17
			circleWriter(document.getElementById("professionCheckmark9"));
		}
		if (functionIndexRight == 13) { //18
			circleWriter(document.getElementById("professionCheckmark10"));
		}
		if (functionIndexRight == 14) { //19
			lineWriter(document.getElementById("line4"));
			circleWriter(document.getElementById("circle6"));
		}
		if (functionIndexRight == 18) { //22
			lineWriter(document.getElementById("line5"));
		}
		if (functionIndexRight == 19) { //23
			circleWriter(document.getElementById("circle7"))
		}
		if (functionIndexRight == 20) { //24
			circleWriter(document.getElementById("courseCheckmark1"));	
		}
		if (functionIndexRight == 21) { //25
			circleWriter(document.getElementById("courseCheckmark2"));
		}
		if (functionIndexRight == 22) { //26
			circleWriter(document.getElementById("courseCheckmark3"));
		}
		if (functionIndexRight == 23) { //27
			circleWriter(document.getElementById("courseCheckmark4"));
		}
		if (functionIndexRight == 25) { //29
			lineWriter(document.getElementById("line6"));
			circleWriter(document.getElementById("circle8"));
		}
		functionIndexRight++;
	}
}

// Увеличивает width у элементов с 0% до 100%
function lineWriter(lineID, i = 0) {
	if (i <= 100) {
		lineID.style.width = i+"%"; // Увеличиваем 
		i++;
		setTimeout(lineWriter, speed/5, lineID, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
	}
}

// Увеличивает opacity у элементов с 0% до 100%
function circleWriter(lineID, i = 0) {
	if (i <= 100) {
		lineID.style.opacity = i+"%"; // Добавляем символ
		i+=4;
		setTimeout(circleWriter, speed, lineID, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
	}
}

// Плавный переход блока ВПРАВО
function goOutsideRight(RightID, i = 0) {
	if (i <= 200) {
		RightID.style.right = i+"vh"; // Добавляем символ
		i++;
		setTimeout(goOutsideRight, speed, RightID, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
	}
}
// Плавный переход блока ВЛЕВО
function goOutsideLeft(RightID, i = 0) {
	if (i <= 200) {
		RightID.style.left = i+"vh"; // Добавляем символ
		i++;
		setTimeout(goOutsideLeft, speed, RightID, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
	}
}

// Побуквенный вывод с рекурсивным вызовом каждого элемента массива в начальном окне. Вызывается в конце кода
function typeWriterStart(textID, txt, i = 0) {
	if (i < txt.length ) {
		textID.innerHTML += txt.charAt(i); // Добавляем символ
		i++;
		setTimeout(typeWriterStart, 40, textID, txt, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
		functionIndexStart++;

		if (functionIndexStart < arrayBlocksStart.length) {
			typeWriterStart(document.getElementById(arrayBlocksStart[functionIndexStart]), arrayTextsStart[functionIndexStart]);	
		}
	}
}

function typeWriterMobile(textID, txt, i = 0) {
	if (i < txt.length ) {
		textID.innerHTML += txt.charAt(i); // Добавляем символ
		i++;
		setTimeout(typeWriterMobile, speed, textID, txt, i); // Рекурсивный вызов с задержкой
	} else {
		i = 0;
		console.log(functionIndexMobile)
		if (functionIndexMobile < arrayBlocksMobile.length) {
			typeWriterMobile(document.getElementById(arrayBlocksMobile[functionIndexMobile]), arrayTextsMobile[functionIndexMobile]);	
		}
		if (functionIndexMobile == 2) {
			circleWriter(document.getElementById("circle5"));
		}
		if (functionIndexMobile == 6) { //3
			circleWriter(document.getElementById("professionCheckmark1"));
		}
		if (functionIndexMobile == 7) { //4
			circleWriter(document.getElementById("professionCheckmark2"));
		}
		if (functionIndexMobile == 8) {
			circleWriter(document.getElementById("professionCheckmark3"));
		}
		if (functionIndexMobile == 9) {
			circleWriter(document.getElementById("professionCheckmark4"));
		}
		if (functionIndexMobile == 10) {
			circleWriter(document.getElementById("professionCheckmark5"));
		}
		if (functionIndexMobile == 14) { //16
			circleWriter(document.getElementById("professionCheckmark8"));
		}
		if (functionIndexMobile == 15) { //17
			circleWriter(document.getElementById("professionCheckmark9"));
		}
		if (functionIndexMobile == 16) { //18
			circleWriter(document.getElementById("professionCheckmark10"));
		}
		if (functionIndexMobile == 17) { //19
			lineWriter(document.getElementById("line4"));
			circleWriter(document.getElementById("circle6"));
		}
		if (functionIndexMobile == 21) { //22
			lineWriter(document.getElementById("line5"));
		}
		if (functionIndexMobile == 22) { //23
			circleWriter(document.getElementById("circle7"))
		}
		if (functionIndexMobile == 23) { //24
			circleWriter(document.getElementById("courseCheckmark1"));	
		}
		if (functionIndexMobile == 24) { //25
			circleWriter(document.getElementById("courseCheckmark2"));
		}
		if (functionIndexMobile == 25) { //26
			circleWriter(document.getElementById("courseCheckmark3"));
		}
		if (functionIndexMobile == 26) { //27
			circleWriter(document.getElementById("courseCheckmark4"));
		}
		if (functionIndexMobile == 27) { //29
			lineWriter(document.getElementById("line6"));
			circleWriter(document.getElementById("circle8"));
		}

		//

		if (functionIndexMobile == 30) {
			circleWriter(document.getElementById("circle1"));
		}
		if (functionIndexMobile == 31) {
			circleWriter(document.getElementById("check1"));
		}
		if (functionIndexMobile == 32) {
			circleWriter(document.getElementById("check2"));
		}
		if (functionIndexMobile == 33) {
			circleWriter(document.getElementById("check3"));
		}
		if (functionIndexMobile == 34) {
			circleWriter(document.getElementById("circle5"));
		}

		if (functionIndexMobile == 35) { // 6
			lineWriter(document.getElementById("line1"));
			circleWriter(document.getElementById("circle2"));
		}
		if (functionIndexMobile == 37) { //9
			lineWriter(document.getElementById("line2"));
			circleWriter(document.getElementById("circle3"));
		}
		if (functionIndexMobile == 38) {
			circleWriter(document.getElementById("skillsCheckmark1"));
		}
		if (functionIndexMobile == 39) {
			circleWriter(document.getElementById("skillsCheckmark2"));
		}
		if (functionIndexMobile == 40) {
			circleWriter(document.getElementById("skillsCheckmark3"));
		}
		if (functionIndexMobile == 41) {
			circleWriter(document.getElementById("skillsCheckmark4"));
		}
		if (functionIndexMobile == 42) {
			circleWriter(document.getElementById("skillsCheckmark5"));
		}
		if (functionIndexMobile == 43) {
			circleWriter(document.getElementById("skillsCheckmark6"));
			lineWriter(document.getElementById("line3"));
			circleWriter(document.getElementById("circle4"));
		}
		if (functionIndexMobile == 44) {
			circleWriter(document.getElementById("qualitiesCheckmark1"));
		}
		if (functionIndexMobile == 45) {
			circleWriter(document.getElementById("qualitiesCheckmark2"));
		}
		if (functionIndexMobile == 46) {
			circleWriter(document.getElementById("qualitiesCheckmark3"));
		}
		functionIndexMobile++;
	}
}

// Создаём массив из текстовых элементов на начальном экране и делаем контент пустым
const textStartDiv = document.querySelectorAll('.startText');
for (let i = 0; i < textStartDiv.length; i++) {
	textStartDiv[i].innerHTML = "";
}

// rezume Height = 768, Width = 512
// Новые высота и ширина для элемента Rezume, чтобы в дальнейшем увеличивать 
const newHeight = window.innerHeight / 768;
const newWidth = window.innerWidth / 512;

// НАЧАЛО ВЫПОЛНЕНИЯ КОДА 
setTimeout(goOutsideRight, 3000, document.getElementById("startWindowLeft"));
setTimeout(goOutsideLeft, 3000, document.getElementById("startWindowRight"));
typeWriterStart(document.getElementById("startText1"), startText1);
circleWriter(document.getElementById("photo"));


if (768 > window.innerWidth) {
	document.querySelector(".rezume").style.transform = 'scale('+ 1 +')'
	if (512 < window.innerWidth) {
		typeWriter(document.getElementById("surname"), textSurname); // Запуск первой итерации у функции typeWriter
	} else {
		typeWriterMobile(document.getElementById("surname"), textSurname);
	}
} else { // если ширина экрана больше 768 px, то изменять размер резюме относительно вертикальной части экрана
	document.querySelector(".rezume").style.transform = 'scale('+ newHeight / 1.05 +')';
	typeWriter(document.getElementById("surname"), textSurname); // Запуск первой итерации у функции typeWriter
}
