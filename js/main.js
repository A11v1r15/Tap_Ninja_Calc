function start() {
	let petTable = $("<tbody></tbody>");
	petList.forEach(pet => {
		let tr = $("<tr></tr>").addClass(pet[petList_TYPE]);
		let td00 = $("<td></td>");
		let fav = $("<a></a>")
			.text(localStorageGetItem(pet[petList_NAME] + "Toggle", "☆"))
			.attr("id", pet[petList_NAME] + "Toggle")
			.click(toggleFav);
		td00.append(fav);
		let th = $("<th></th>");
		let label = $("<label></label>").attr("for", "in" + pet[petList_NAME] + "Bond")
			.text(pet[petList_NAME]);
		th.append(label);
		let td0 = $("<td></td>");
		let input0 = $("<input></input>").attr("type", "number")
			.attr("min", 0).attr("max", 15)
			.attr("id", "in" + pet[petList_NAME] + "Bond")
			.attr("name", "in" + pet[petList_NAME] + "Bond")
			.val(localStorageGetItem(pet[petList_NAME] + "Bond", 0));
		input0.change(onChangePetBond);
		td0.append(input0);
		let td1 = $("<td></td>").attr("id", "out" + pet[petList_NAME] + "Medals")
			.text("NaN").addClass("Medal");
		let td2 = $("<td></td>").attr("id", "out" + pet[petList_NAME] + "Time").text("NaN");
		let td3 = $("<td></td>").attr("id", "out" + pet[petList_NAME] + "MedalsSpent")
			.text("NaN").addClass("Medal");
		let td4 = $("<td></td>");
		let input1 = $("<input></input>").attr("type", "number")
			.attr("min", 0).attr("max", 12)
			.attr("id", "in" + pet[petList_NAME] + "Stars")
			.attr("name", "in" + pet[petList_NAME] + "Stars")
			.val(localStorageGetItem(pet[petList_NAME] + "Stars", 0));
		input1.change(onChangePetStars);
		td4.append(input1);
		let td5 = $("<td colspan='3'></td>").attr("id", "out" + pet[petList_NAME] + "Feathers")
			.text("NaN").addClass("Feather");
		tr.append(td00).append(th).append(td0).append(td1).append(td2).append(td3).append(td4).append(td5);
		petTable.append(tr);
	});
	let totalPet = $("<tr class='header'><th rowspan='2' colspan='2'>Total:</th><td rowspan='2' id='outTotalBond'>NaN</td><td rowspan='2' id='outTotalMedals'>NaN</td><td rowspan='2' id='outTotalTime'>NaN</td></td><td rowspan='2' id='outTotalMedalsSpent'>NaN</td><td rowspan='2' id='outTotalPetStars'>NaN</td><td id='outAquaticFeathers' class='Aquatic Feather'>NaN</td><td id='outCritterFeathers' class='Critter Feather'>NaN</td></tr><tr><td id='outFlyingFeathers' class='Flying Feather'>NaN</td><td id='outBeastFeathers' class='Beast Feather'>NaN</td></tr>");
	let hidePetInput = $("<input></input>").attr("type", "checkbox").attr("id", "hidePetCheckbox").change(hidePet);
	let hidePetInputLabel = $("<label>").attr("for", "hidePetCheckbox").text("Hide non-obtained pets");
	let hidePetFavInput = $("<input></input>").attr("type", "checkbox").attr("id", "hidePetFavCheckbox").change(hidePetFav);
	let hidePetFavInputLabel = $("<label>").attr("for", "hidePetFavCheckbox").text("Hide ☆");
	let tdFp = $("<td colspan='5' style='text-align: left;'></td>");
	tdFp.append(hidePetInput).append(hidePetInputLabel).append(hidePetFavInput).append(hidePetFavInputLabel);
	let petStorage0 = $("<tr class='header'></tr>");
	let petStorage1 = $("<td colspan='10'></td>");
	let pstd = $("<td></td>");
	let usePetStorageInput = $("<input></input>").attr("type", "checkbox").attr("id", "usePetStorageCheckbox");
	let petLabelStorage = $("<label for='usePetStorageCheckbox'>Storage:</label>");
	pstd.append(usePetStorageInput).append(petLabelStorage);
	let pstd0 = $("<td class='Medal'><div class='Cell'><input type='number' min='0' max='9999999' id='storageMedal' onchange='onChangeStorage()' title='Medal'><div class='LocalizedLabel' id='labelStorageMedal'>NaN</div></div></td>");
	let pstd1 = $("<td class='Aquatic Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageAquaticFeather' onchange='onChangeStorage()' title='Aquatic Feather'><div class='LocalizedLabel' id='labelStorageAquaticFeather'>NaN</div></div></td>");
	let pstd2 = $("<td class='Critter Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageCritterFeather' onchange='onChangeStorage()' title='Critter Feather'><div class='LocalizedLabel' id='labelStorageCritterFeather'>NaN</div></div></td>");
	let pstd3 = $("<td class='Flying Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageFlyingFeather' onchange='onChangeStorage()' title='Flying Feather'><div class='LocalizedLabel' id='labelStorageFlyingFeather'>NaN</div></div></td>");
	let pstd4 = $("<td class='Beast Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageBeastFeather' onchange='onChangeStorage()' title='Beast Feather'><div class='LocalizedLabel' id='labelStorageBeastFeather'>NaN</div></div></td>");
	petStorage1.append(pstd).append(pstd0).append(pstd1).append(pstd2).append(pstd3).append(pstd4);
	petStorage0.append(petStorage1);
	petTable.append(totalPet).append(petStorage0).append(tdFp);
	$("#petTable").append(petTable);

	let heroTable = $("<tbody></tbody>");
	heroList.forEach(hero => {
		let tr = $("<tr></tr>").addClass(hero[heroList_RARITY]);
		let td00 = $("<td></td>");
		let fav = $("<a></a>")
			.text(localStorageGetItem(hero[heroList_NAME] + "Toggle", "☆"))
			.attr("id", hero[heroList_NAME] + "Toggle")
			.click(toggleFav);
		td00.append(fav);
		let th = $("<th></th>").addClass(hero[heroList_FACTION]).addClass(hero[heroList_CLASS]);
		let label = $("<label></label>").attr("for", "in" + hero[heroList_NAME] + "Stars")
			.text(hero[heroList_NAME])
			.attr("title", hero[heroList_TITLE]);
		th.append(label);
		let td0 = $("<td></td>");
		let input0 = $("<input></input>").attr("type", "number")
			.attr("min", 0).attr("max", 12)
			.attr("id", "in" + hero[heroList_NAME] + "Stars")
			.attr("name", "in" + hero[heroList_NAME] + "Stars")
			.val(localStorageGetItem(hero[heroList_NAME] + "Stars", 0));
		input0.change(onChangeHeroStars);
		td0.append(input0);
		let td1 = $("<td colspan='2'></td>").attr("id", "out" + hero[heroList_NAME] + "Dust")
			.text("NaN").addClass(hero[heroList_FACTION]).addClass("Dust");
		let td2 = $("<td></td>");
		let input1 = $("<input></input>").attr("type", "number")
			.attr("min", 0).attr("max", 160)
			.attr("id", "in" + hero[heroList_NAME] + "Level")
			.attr("name", "in" + hero[heroList_NAME] + "Level")
			.val(localStorageGetItem(hero[heroList_NAME] + "Level", 0));
		input1.change(onChangeHeroLevels);
		td2.append(input1);
		let td3 = $("<td></td>").attr("id", "out" + hero[heroList_NAME] + "ExperienceNeeded")
			.text("NaN").addClass("Experience");
		let td4 = $("<td></td>").attr("id", "out" + hero[heroList_NAME] + "ExperienceCumulated")
			.text("NaN").addClass("Experience");
		tr.append(td00).append(th).append(td0).append(td1).append(td2).append(td3).append(td4);
		heroTable.append(tr);
	});
	let totalHero = $("<tr class='header'><th rowspan='2' colspan='2'>Total:</th><td id='outTotalHeroStars' rowspan='2'>NaN</td><td id='outWaterDust' class='Water Dust'>NaN</td><td id='outEarthDust' class='Earth Dust'>NaN</td><td id='outTotalHeroLevels' rowspan='2'>NaN</td><td id='outTotalHeroExperienceNeeded' rowspan='2'>NaN</td><td id='outTotalHeroExperienceCumulated' rowspan='2'>NaN</td></tr><tr><td id='outWindDust' class='Wind Dust'>NaN</td><td id='outFireDust' class='Fire Dust'>NaN</td></tr>");
	let hideHeroInput = $("<input></input>").attr("type", "checkbox").attr("id", "hideHeroCheckbox").change(hideHero);
	let hideHeroInputLabel = $("<label>").attr("for", "hideHeroCheckbox").text("Hide non-obtained heroes");
	let hideHeroFavInput = $("<input></input>").attr("type", "checkbox").attr("id", "hideHeroFavCheckbox").change(hideHeroFav);
	let hideHeroFavInputLabel = $("<label>").attr("for", "hideHeroFavCheckbox").text("Hide ☆");
	let tdFh = $("<td colspan='5' style='text-align: left;'></td>");
	tdFh.append(hideHeroInput).append(hideHeroInputLabel).append(hideHeroFavInput).append(hideHeroFavInputLabel);
	let heroStorage0 = $("<tr class='header'></tr>");
	let heroStorage1 = $("<td colspan='8'></td>");
	let hstd = $("<td></td>");
	let useHeroStorageInput = $("<input></input>").attr("type", "checkbox").attr("id", "useHeroStorageCheckbox");
	let heroLabelStorage = $("<label for='useHeroStorageCheckbox'>Storage:</label>");
	hstd.append(useHeroStorageInput).append(heroLabelStorage);
	let hstd0 = $("<td class='Water Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageWaterDust' onchange='onChangeStorage()' title='Water Dust'><div class='LocalizedLabel' id='labelStorageWaterDust'>NaN</div></div></td>");
	let hstd1 = $("<td class='Earth Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageEarthDust' onchange='onChangeStorage()' title='Earth Dust'><div class='LocalizedLabel' id='labelStorageEarthDust'>NaN</div></div></td>");
	let hstd2 = $("<td class='Wind Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageWindDust' onchange='onChangeStorage()' title='Wind Dust'><div class='LocalizedLabel' id='labelStorageWindDust'>NaN</div></div></td>");
	let hstd3 = $("<td class='Fire Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageFireDust' onchange='onChangeStorage()' title='Fire Dust'><div class='LocalizedLabel' id='labelStorageFireDust'>NaN</div></div></td>");
	let hstd4 = $("<td class='Experience'><div class='Cell'><input type='number' min='0' max='9999999' id='storageExperience' onchange='onChangeStorage()' title='Experience'><div class='LocalizedLabel' id='labelStorageExperience'>NaN</div></div></td>");
	heroStorage1.append(hstd).append(hstd0).append(hstd1).append(hstd2).append(hstd3).append(hstd4);
	heroStorage0.append(heroStorage1);
	heroTable.append(totalHero).append(heroStorage0).append(tdFh);
	$("#heroTable").append(heroTable);

	let equipmentTable = $("#equipmentTable tbody");
	Object.keys(lookUpEquipments).forEach(item => {
		let tr = $("<tr></tr>").addClass("Equipment");
		let th = $("<th></th>");
		let label = $("<label></label>").attr("for", "in" + item)
			.text(item);
		th.append(label);
		let td0 = $("<td></td>");
		let input = $("<input></input>").attr("type", "number")
			.attr("min", 0).attr("max", lookUpEquipments[item][25][lookUpEquipments_BONUS])
			.attr("step", lookUpEquipments[item][2][1] - lookUpEquipments[item][1][lookUpEquipments_BONUS])
			.attr("id", "in" + item)
			.attr("name", "in" + item)
			.val(localStorageGetItem(item + "Bonus", 0));
		input.change(onChangeEquipmentBonus);
		td0.append(input);
		let td1 = $("<td></td>").attr("id", "out" + item + "Level").text("NaN");
		let td2 = $("<td></td>").attr("id", "out" + item + "Cost").text("NaN").addClass("Amber");
		let td3 = $("<td></td>").attr("id", "out" + item + "Amber").text("NaN").addClass("Amber");
		let td4 = $("<td></td>").attr("id", "out" + item + "AmberSpent").text("NaN").addClass("Amber");
		tr.append(th).append(td0).append(td1).append(td2).append(td3).append(td4);
		equipmentTable.append(tr);
	});
	let totalEquipment = $("<tr class='header'><th>Total:</th><td colspan='3'></td><td id='outTotalAmber'>NaN</td><td id='outTotalAmberSpent'>NaN</td></tr>");
	let equipmentStorage0 = $("<tr class='header'></tr>");
	let equipmentStorage1 = $("<td colspan='6'></td>");
	let estd = $("<td></td>");
	let useEquipmentStorageInput = $("<input></input>").attr("type", "checkbox").attr("id", "useEquipmentStorageCheckbox");
	let equipmentLabelStorage = $("<label for='useEquipmentStorageCheckbox'>Storage:</label>");
	estd.append(useEquipmentStorageInput).append(equipmentLabelStorage);
	let estd0 = $("<td class='Amber'><div class='Cell'><input type='number' min='0' id='storageAmber' onchange='onChangeStorage()' title='Amber'><div class='LocalizedLabel' id='labelStorageAmber'>NaN</div></div></td>");
	equipmentStorage1.append(estd).append(estd0);
	equipmentStorage0.append(equipmentStorage1);
	equipmentTable.append(totalEquipment).append(equipmentStorage0);

	let tintTable = $("<tbody></tbody>");
	let header1 = $("<tr class='header'><th>Skin</th><th>17500000 Enemies</th><th>250 Challenges</th><th>25000 Amber</th><th>150 Dungeon</th></tr>");
	let header2 = $("<tr class='header'><th>Skin</th><th>25000000 Enemies</th><th>350 Challenges</th><th>35000 Amber</th><th>200 Dungeon</th></tr>");
	tintList.forEach(tint => {
		let tr = $("<tr></tr>").addClass(getPetClass(tint[tintList_PARENT]));
		let th = $("<th></th>");
		let label = $("<label></label>").text(tint[tintList_NAME]);
		th.append(label);
		let td0 = $("<td></td>");
		if (tint[tintList_ENEMY_COST] != 0) {
			let wrapper0 = $("<div></div>").addClass("Cell");
			let input0 = $("<input></input>").attr("type", "number")
				.attr("min", 0).attr("max", tint[tintList_ENEMY_COST])
				.attr("id", "in" + tint[tintList_NAME] + "TintEnemies")
				.attr("name", "in" + tint[tintList_NAME] + "TintEnemies")
				.val(localStorageGetItem(tint[tintList_NAME] + "TintEnemies", 0));
			input0.change(onChangeTint);
			let label0 = $("<div></div>").addClass("LocalizedLabel TintEnemies")
				.attr("id", "label" + tint[tintList_NAME] + "TintEnemies")
				.text(Number(input0.val()).toLocaleString());
			wrapper0.append(input0).append(label0);
			td0.append(wrapper0);
		}
		td0.css("background", tint[tintList_ENEMY_COLOR]);
		let td1 = $("<td></td>");
		if (tint[tintList_CHALLENGE_COST] != 0) {
			let wrapper1 = $("<div></div>").addClass("Cell");
			let input1 = $("<input></input>").attr("type", "number")
				.attr("min", 0).attr("max", tint[tintList_CHALLENGE_COST])
				.attr("id", "in" + tint[tintList_NAME] + "TintChallenges")
				.attr("name", "in" + tint[tintList_NAME] + "TintChallenges")
				.val(localStorageGetItem(tint[tintList_NAME] + "TintChallenges", 0));
			input1.change(onChangeTint);
			let label1 = $("<div></div>").addClass("LocalizedLabel TintChallenges")
				.attr("id", "label" + tint[tintList_NAME] + "TintChallenges")
				.text(Number(input1.val()).toLocaleString());
			wrapper1.append(input1).append(label1);
			td1.append(wrapper1);
		}
		td1.css("background", tint[tintList_CHALLENGE_COLOR]);
		let td2 = $("<td></td>");
		if (tint[tintList_AMBER_COST] != 0) {
			let wrapper2 = $("<div></div>").addClass("Cell");
			let input2 = $("<input></input>").attr("type", "number")
				.attr("min", 0).attr("max", tint[tintList_AMBER_COST])
				.attr("id", "in" + tint[tintList_NAME] + "TintAmber")
				.attr("name", "in" + tint[tintList_NAME] + "TintAmber")
				.val(localStorageGetItem(tint[tintList_NAME] + "TintAmber", 0));
			input2.change(onChangeTint);
			let label2 = $("<div></div>").addClass("LocalizedLabel TintAmber")
				.attr("id", "label" + tint[tintList_NAME] + "TintAmber")
				.text(Number(input2.val()).toLocaleString());
			wrapper2.append(input2).append(label2);
			td2.append(wrapper2);
		}
		td2.css("background", tint[tintList_AMBER_COLOR]);
		let td3 = $("<td></td>");
		if (tint[tintList_DUNGEON_COST] != 0) {
			let wrapper3 = $("<div></div>").addClass("Cell");
			let input3 = $("<input></input>").attr("type", "number")
				.attr("min", 0).attr("max", tint[tintList_DUNGEON_COST])
				.attr("id", "in" + tint[tintList_NAME] + "TintDungeon")
				.attr("name", "in" + tint[tintList_NAME] + "TintDungeon")
				.val(localStorageGetItem(tint[tintList_NAME] + "TintDungeon", 0));
			input3.change(onChangeTint);
			let label3 = $("<div></div>").addClass("LocalizedLabel TintDungeon")
				.attr("id", "label" + tint[tintList_NAME] + "TintDungeon")
				.text(Number(input3.val()).toLocaleString());
			wrapper3.append(input3).append(label3);
			td3.append(wrapper3);
		}
		td3.css("background", tint[tintList_DUNGEON_COLOR]);
		tr.append(th).append(td0).append(td1).append(td2).append(td3);
		tintTable.append(tr);
		if (tintList.indexOf(tint) == 21)
			tintTable.append(header1);
		if (tintList.indexOf(tint) == 31)
			tintTable.append(header2);
	});
	let totalTint = $("<tr class='header'><th>Total missing:</th><td id='outTotalTintEnemies'>NaN</td><td id='outTotalTintChallenges'>NaN</td><td id='outTotalTintAmber'>NaN</td><td id='outTotalTintDungeon'>NaN</td></tr>");
	let optimalTint = $("<tr class='header'><th>Optmized:</th><td id='outOptimalTintEnemies'>NaN</td><td id='outOptimalTintChallenges'>NaN</td><td id='outOptimalTintAmber'>NaN</td><td id='outOptimalTintDungeon'>NaN</td></tr>");
	let hideTintInput = $("<input></input>").attr("type", "checkbox").attr("id", "hideTintCheckbox")
		.change(hideTint);
	let hideTintInputLabel = $("<label>").attr("for", "hideTintCheckbox").text("Hide completed tints");
	let hideUnobtainedTintInput = $("<input></input>").attr("type", "checkbox").attr("id", "hideUnobtainedTintCheckbox")
		.change(hideUnobtainedTint);
	let hideUnobtainedTintInputLabel = $("<label>").attr("for", "hideUnobtainedTintCheckbox").text("Hide non-obtained pets");
	let tdFt = $("<td colspan='5' style='text-align: left;'></td>");
	tdFt.append(hideTintInput).append(hideTintInputLabel).append(hideUnobtainedTintInput).append(hideUnobtainedTintInputLabel)
	tintTable.append(totalTint).append(optimalTint).append(tdFt);
	$("#tintTable").append(tintTable);

	let storageTable = $("#storageTable tbody");
	let str0  = $("<td class='Aquatic Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabAquaticFeather' onchange='onChangeStorageTab()' title='Aquatic Feather'><div class='LocalizedLabel' id='labelStorageTabAquaticFeather'>NaN</div></div></td>");
	let str1  = $("<td class='Critter Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabCritterFeather' onchange='onChangeStorageTab()' title='Critter Feather'><div class='LocalizedLabel' id='labelStorageTabCritterFeather'>NaN</div></div></td>");
	let str2  = $("<td class='Flying Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabFlyingFeather' onchange='onChangeStorageTab()' title='Flying Feather'><div class='LocalizedLabel' id='labelStorageTabFlyingFeather'>NaN</div></div></td>");
	let str3  = $("<td class='Beast Feather'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabBeastFeather' onchange='onChangeStorageTab()' title='Beast Feather'><div class='LocalizedLabel' id='labelStorageTabBeastFeather'>NaN</div></div></td>");
	let str4  = $("<td class='Water Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabWaterDust' onchange='onChangeStorageTab()' title='Water Dust'><div class='LocalizedLabel' id='labelStorageTabWaterDust'>NaN</div></div></td>");
	let str5  = $("<td class='Earth Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabEarthDust' onchange='onChangeStorageTab()' title='Earth Dust'><div class='LocalizedLabel' id='labelStorageTabEarthDust'>NaN</div></div></td>");
	let str6  = $("<td class='Wind Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabWindDust' onchange='onChangeStorageTab()' title='Wind Dust'><div class='LocalizedLabel' id='labelStorageTabWindDust'>NaN</div></div></td>");
	let str7  = $("<td class='Fire Dust'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabFireDust' onchange='onChangeStorageTab()' title='Fire Dust'><div class='LocalizedLabel' id='labelStorageTabFireDust'>NaN</div></div></td>");
	let str8  = $("<td class='Amber'><div class='Cell'><input type='number' min='0' id='storageTabAmber' onchange='onChangeStorageTab()' title='Amber'><div class='LocalizedLabel' id='labelStorageTabAmber'>NaN</div></div></td>");
	let str9  = $("<td class='Medal'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabMedal' onchange='onChangeStorageTab()' title='Medal'><div class='LocalizedLabel' id='labelStorageTabMedal'>NaN</div></div></td>");
	let str10 = $("<td class='Experience'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabExperience' onchange='onChangeStorageTab()' title='Experience'><div class='LocalizedLabel' id='labelStorageTabExperience'>NaN</div></div></td>");
	let str11 = $("<td class='Zen'><div class='Cell'><input type='number' min='0' max='9999999' id='storageTabZen' onchange='onChangeStorageTab()' title='Zen'><div class='LocalizedLabel' id='labelStorageTabZen'>NaN</div></div></td>");
	let str12 = $("<td class='Zen' hidden><div class='Cell'><input type='number' min='0' max='9999999' id='storageZen' onchange='onChangeStorageTab()' title='Zen'><div class='LocalizedLabel' id='labelStorageZen'>NaN</div></div></td>");
	let strow0 = $("<tr></tr>");
	strow0.append(str0).append(str1).append(str2).append(str3);
	let strow1 = $("<tr></tr>");
	strow1.append(str4).append(str5).append(str6).append(str7);
	let strow2 = $("<tr class='header	'></tr>");
	strow2.append(str8).append(str9).append(str10).append(str11).append(str12);
	storageTable.append(strow0).append(strow1).append(strow2);

	currencies.forEach(currency => {
		$("#storageTab" + currency).val(localStorageGetItem("storage" + currency, 0));
		$("#storage" + currency).val(localStorageGetItem("storage" + currency, 0));
	})

	$("#tintTable .header").eq(0).children().eq(1).text((10000000).toLocaleString() + " Enemies");
	$("#tintTable .header").eq(0).children().eq(3).text((15000).toLocaleString() + " Amber ");
	$("#tintTable .header").eq(1).children().eq(1).text((17500000).toLocaleString() + " Enemies");
	$("#tintTable .header").eq(1).children().eq(3).text((25000).toLocaleString() + " Amber ");
	$("#tintTable .header").eq(2).children().eq(1).text((25000000).toLocaleString() + " Enemies");
	$("#tintTable .header").eq(2).children().eq(3).text((35000).toLocaleString() + " Amber ");

	$("#PetBondCap")  .val(localStorageGetItem("PetBondCap", 15)).change();
	$("#PetStarCap")  .val(localStorageGetItem("PetStarCap", 12)).change();
	$("#HeroStarCap") .val(localStorageGetItem("HeroStarCap", 12)).change();
	$("#HeroLevelCap").val(localStorageGetItem("HeroLevelCap", 160)).change();
	hidePetInput .prop("checked", localStorageGetItem("HidePet",  'false') == 'true').change();
	hideHeroInput.prop("checked", localStorageGetItem("HideHero", 'false') == 'true').change();
	hideTintInput.prop("checked", localStorageGetItem("HideTint", 'false') == 'true').change();
	hideUnobtainedTintInput.prop("checked", localStorageGetItem("HideUnobtainedTint", 'false') == 'true').change();
	onChangeEquipmentBonus();
	onChangeTint();
	onChangeStorage();
	tab(localStorageGetItem("Tab", 'pet'));
	if (localStorageGetItem("noFunMode", 'false') == 'true') {
		$("#noFunButton").click(funMode);
		noFunMode();
	} else {
		$("#noFunButton").click(noFunMode);
	}
	$("#importFile").on("change", function (event) {
		const file = event.target.files[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = function (e) {
			importData(e.target.result);
		};
		reader.readAsText(file);
	});
	$("#importGameFile").on("change", function (event) {
		const file = event.target.files[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = function (e) {
			importGameData(e.target.result);
		};
		reader.readAsText(file);
	});
}

function toggleFav(event) {
	if(event.target.text == "☆")
		event.target.text = "★"
	else
	if(event.target.text == "★")
		event.target.text = "☆"
	localStorage.setItem(event.target.id, event.target.text)
}

function onChangePetBond(event) {
	let bondTotal = 0;
	let medalsTotal = 0;
	let timeTotal = 0;
	let medalsSpentTotal = 0;
	let timeRanking = [];
	petList.forEach(pet => {
		localStorage.setItem(pet[petList_NAME] + "Bond", $("#in" + pet[petList_NAME] + "Bond").val());
		if ($("#in" + pet[petList_NAME] + "Bond").is(":visible")) {
			bondTotal += Number($("#in" + pet[petList_NAME] + "Bond").val());
			let medalResult = calcMedals($("#in" + pet[petList_NAME] + "Bond").val());
			$("#out" + pet[petList_NAME] + "Medals").text(medalResult);
			medalsTotal += medalResult;
			let timeResult = calcTime($("#in" + pet[petList_NAME] + "Bond").val());
			$("#out" + pet[petList_NAME] + "Time").text(formatTime(timeResult));
			$("#out" + pet[petList_NAME] + "Time").attr("title", "About " + Math.ceil(timeResult / 86400) + " days");
			if ($("#in" + pet[petList_NAME] + "Stars").val() == 0) {
				$("#out" + pet[petList_NAME] + "Time").removeClass().addClass("Unobtained");
			} else if (timeResult != 0) {
				timeRanking.push([timeResult, pet[petList_NAME]]);
			} else {
				$("#out" + pet[petList_NAME] + "Time").removeClass().addClass("Complete");
			}
			let medalsSpentResult = calcMedalsSpent($("#in" + pet[petList_NAME] + "Bond").val());
			if ($("#usePetStorageCheckbox").prop("checked")) {
				let deltaMedal = $("#out" + pet[petList_NAME] + "MedalsSpent").text().replace(/\D/g, "") - medalsSpentResult;
				let storageMedalValue = parseInt($("#storageMedal").val(), 10) || 0;
				$("#storageMedal").val(storageMedalValue + deltaMedal);
				$("#storageMedal").trigger("change");
			}
			$("#out" + pet[petList_NAME] + "MedalsSpent").text(medalsSpentResult);
			medalsSpentTotal += medalsSpentResult;
		}
	});
	timeRanking.sort((a, b) => a[0] - b[0]);
	let x = 3;
	if (bondTotal < 125) {
		x = 2;
		timeRanking.sort((a, b) => b[0] - a[0]);
		if (bondTotal < 60) {
			x = 1;
		}
	}
	for (let i = 0; i < timeRanking.length; i += x) {
		timeTotal += timeRanking[i][0];
		if (x >= 1 && i + 0 < timeRanking.length) $("#out" + timeRanking[i + 0][1] + "Time").removeClass().addClass("Group" + ((i / x) < 9 ? ((i / x) + 1) : 0));
		if (x >= 2 && i + 1 < timeRanking.length) $("#out" + timeRanking[i + 1][1] + "Time").removeClass().addClass("Group" + ((i / x) < 9 ? ((i / x) + 1) : 0));
		if (x >= 3 && i + 2 < timeRanking.length) $("#out" + timeRanking[i + 2][1] + "Time").removeClass().addClass("Group" + ((i / x) < 9 ? ((i / x) + 1) : 0));
	}
	$("#outTotalBond").text(bondTotal);
	$("#outTotalMedals").text(medalsTotal.toLocaleString());
	$("#outTotalTime").text(formatTime(timeTotal));
	let timeInDays = Math.ceil(timeTotal / 86400);
	let timeInYears = Math.ceil(timeInDays / 365);
	let titleText = "Optimally about ";
	if (timeInDays >= 365) {
		titleText += timeInYears + "y " + (timeInDays % 365);
	} else {
		titleText += timeInDays;
	}
	if (bondTotal < 60) {
		titleText += "d with 1 slot";
	} else if (bondTotal < 125) {
		titleText += "d with 2 slots";
	} else {
		titleText += "d with 3 slots";
	}
	$("#outTotalTime").attr("title", titleText);
	$("#outTotalMedalsSpent").text(medalsSpentTotal.toLocaleString());
}

function onChangePetStars(event) {
	$("#PetStarCap").val(Number($("#PetStarCap").val()));
	$("#PetStarCap").removeClass().addClass("S" + $("#PetStarCap").val());
	let starsTotal = 0;
	let feathers = {};
	petList.forEach(pet => {
		feathers[pet[petList_TYPE]] = 0;
	});
	petList.forEach(pet => {
		if ($("#in" + pet[petList_NAME] + "Stars").is(":visible")) {
			localStorage.setItem(pet[petList_NAME] + "Stars", $("#in" + pet[petList_NAME] + "Stars").val());
			starsTotal += Number($("#in" + pet[petList_NAME] + "Stars").val());
			let feathersResult = calcFeathers($("#in" + pet[petList_NAME] + "Stars").val());
			if ($("#usePetStorageCheckbox").prop("checked")) {
				let deltaFeathers = $("#out" + pet[petList_NAME] + "Feathers").text().replace(/\D/g, "") - feathersResult;
				let storageFeatherValue = parseInt($("#storage" + pet[petList_TYPE] + "Feather").val(), 10) || 0;
				$("#storage" + pet[petList_TYPE] + "Feather").val(storageFeatherValue - deltaFeathers);
				$("#storage" + pet[petList_TYPE] + "Feather").trigger("change");
			}
			$("#out" + pet[petList_NAME] + "Feathers").text(feathersResult.toLocaleString());
			feathers[pet[petList_TYPE]] += feathersResult;
			$("#in" + pet[petList_NAME] + "Stars").val(Number($("#in" + pet[petList_NAME] + "Stars").val()));
			$("#in" + pet[petList_NAME] + "Stars").removeClass().addClass("S" + $("#in" + pet[petList_NAME] + "Stars").val());
			if ($("#in" + pet[petList_NAME] + "Stars").val() > 0 && $("#in" + pet[petList_NAME] + "Bond").val() == 0)
				$("#in" + pet[petList_NAME] + "Bond").val(1).change();
			if ($("#in" + pet[petList_NAME] + "Stars").val() == 0)
				$("#in" + pet[petList_NAME] + "Bond").val(0).change();
		}
	});
	$("#outTotalPetStars").text(starsTotal);
	Object.keys(feathers).forEach(kind => {
		$("#out" + kind + "Feathers").text(feathers[kind].toLocaleString());
	});
	onChangeTint(event);
}

function onChangeHeroStars(event) {
	$("#HeroStarCap").val(Number($("#HeroStarCap").val()));
	$("#HeroStarCap").removeClass().addClass("S" + $("#HeroStarCap").val());
	let starsTotal = 0;
	let dust = {};
	heroList.forEach(hero => {
		dust[hero[heroList_FACTION]] = 0;
	});
	heroList.forEach(hero => {
		if ($("#in" + hero[heroList_NAME] + "Stars").is(":visible")) {
			localStorage.setItem(hero[heroList_NAME] + "Stars", $("#in" + hero[heroList_NAME] + "Stars").val());
			starsTotal += Number($("#in" + hero[heroList_NAME] + "Stars").val());
			let dustResult = calcDust($("#in" + hero[heroList_NAME] + "Stars").val(), hero[heroList_RARITY]);
			if ($("#useHeroStorageCheckbox").prop("checked")) {
				let deltaDust = $("#out" + hero[heroList_NAME] + "Dust").text().replace(/\D/g, "") - dustResult;
				let storageDustValue = parseInt($("#storage" + hero[heroList_FACTION] + "Dust").val(), 10) || 0;
				$("#storage" + hero[heroList_FACTION] + "Dust").val(storageDustValue - deltaDust);
				$("#storage" + hero[heroList_FACTION] + "Dust").trigger("change");
			}
			$("#out" + hero[heroList_NAME] + "Dust").text(dustResult.toLocaleString());
			dust["Total"] += dustResult;
			dust[hero[heroList_FACTION]] += dustResult;
			$("#in" + hero[heroList_NAME] + "Stars").val(Number($("#in" + hero[heroList_NAME] + "Stars").val()));
			$("#in" + hero[heroList_NAME] + "Stars").removeClass().addClass("S" + $("#in" + hero[heroList_NAME] + "Stars").val());
			if ($("#in" + hero[heroList_NAME] + "Stars").val() > 0 && $("#in" + hero[heroList_NAME] + "Level").val() == 0)
				$("#in" + hero[heroList_NAME] + "Level").val(1).change();
			if ($("#in" + hero[heroList_NAME] + "Stars").val() == 0)
				$("#in" + hero[heroList_NAME] + "Level").val(0).change();
		}
	});
	$("#outTotalHeroStars").text(starsTotal);
	Object.keys(dust).forEach(faction => {
		$("#out" + faction + "Dust").text(dust[faction].toLocaleString());
	});
}

function onChangeHeroLevels(event) {
	let levelsTotal = 0;
	let experienceNeededTotal = 0;
	let experienceCumulatedTotal = 0;
	heroList.forEach(hero => {
		if ($("#in" + hero[heroList_NAME] + "Level").is(":visible")) {
			localStorage.setItem(hero[heroList_NAME] + "Level", $("#in" + hero[heroList_NAME] + "Level").val());
			levelsTotal += Number($("#in" + hero[heroList_NAME] + "Level").val());
			let experienceNeeded = calcExperience($("#in" + hero[heroList_NAME] + "Level").val());
			$("#out" + hero[heroList_NAME] + "ExperienceNeeded").text(experienceNeeded.toLocaleString());
			experienceNeededTotal += experienceNeeded;
			let experienceCumulated = calcCumulatedExperience($("#in" + hero[heroList_NAME] + "Level").val());
			if ($("#useHeroStorageCheckbox").prop("checked")) {
				let deltaExperience = $("#out" + hero[heroList_NAME] + "ExperienceCumulated").text().replace(/\D/g, "") - experienceCumulated;
				let storageExperienceValue = parseInt($("#storageExperience").val(), 10) || 0;
				$("#storageExperience").val(storageExperienceValue + deltaExperience);
				$("#storageExperience").trigger("change");
			}
			$("#out" + hero[heroList_NAME] + "ExperienceCumulated").text(experienceCumulated.toLocaleString());
			experienceCumulatedTotal += experienceCumulated;
		}
	});
	$("#outTotalHeroLevels").text(levelsTotal);
	$("#outTotalHeroExperienceNeeded").text(experienceNeededTotal.toLocaleString());
	$("#outTotalHeroExperienceCumulated").text(experienceCumulatedTotal.toLocaleString());
}

function onChangePetBondCap(event) {
	localStorage.setItem("PetBondCap", $("#PetBondCap").val());
	$("#usePetStorageCheckbox").prop("checked", false);
	onChangePetBond(event);
}

function onChangePetStarCap(event) {
	localStorage.setItem("PetStarCap", $("#PetStarCap").val());
	$("#usePetStorageCheckbox").prop("checked", false);
	onChangePetStars(event);
}

function onChangeHeroStarCap(event) {
	localStorage.setItem("HeroStarCap", $("#HeroStarCap").val());
	$("#useHeroStorageCheckbox").prop("checked", false);
	onChangeHeroStars(event);
}

function onChangeHeroLevelCap(event) {
	localStorage.setItem("HeroLevelCap", $("#HeroLevelCap").val());
	$("#useHeroStorageCheckbox").prop("checked", false);
	onChangeHeroLevels(event);
}

function onChangeEquipmentBonus(event) {
	let lvlTotal = 0;
	let amberTotal = 0;
	let amberSpentTotal = 0;
	Object.keys(lookUpEquipments).forEach(item => {
		localStorage.setItem(item + "Bonus", $("#in" + item).val());
		let step = lookUpEquipments[item][2][lookUpEquipments_BONUS] - lookUpEquipments[item][1][lookUpEquipments_BONUS];
		let lvl = (Number($("#in" + item).val()) * 10) / (step * 10);
		lvlTotal += lvl;
		let cost = lookUpEquipments[item][lvl][lookUpEquipments_PRICE];
		let amber = calcAmber(item, lvl);
		let amberSpent = calcAmberSpent(item, lvl);
		amberTotal += amber;
		amberSpentTotal += amberSpent;
		if ($("#useEquipmentStorageCheckbox").prop("checked")) {
			let deltaAmber = $("#out" + item + "AmberSpent").text().replace(/\D/g, "") - amberSpent;
			let storageAmberValue = parseInt($("#storageAmber").val(), 10) || 0;
			$("#storageAmber").val(storageAmberValue + deltaAmber);
			$("#storageAmber").trigger("change");
		}
		$("#out" + item + "Level").text(lvl);
		$("#out" + item + "Cost").text(cost.toLocaleString());
		$("#out" + item + "Amber").text(amber.toLocaleString());
		$("#out" + item + "AmberSpent").text(amberSpent.toLocaleString());
	});
	$("#outTotalAmber").text(amberTotal.toLocaleString());
	$("#outTotalAmberSpent").text(amberSpentTotal.toLocaleString());
	let lvlTotalWidth = (lvlTotal / (Object.keys(lookUpEquipments).length * 25)) * 100
	$("#equipmentBar div").attr("style", "width:" + lvlTotalWidth + "%;").text("+" + lvlTotal + "%");
}

function onChangeStorage(event) {
	currencies.forEach(currency => {
		let value = $("#storage" + currency).val();
		localStorage.setItem("storage" + currency, value);
		$("#storageTab" + currency).val(value);
		$("#labelStorage" + currency).text(Number(value).toLocaleString());
		$("#labelStorageTab" + currency).text(Number(value).toLocaleString());
	})
}

function onChangeStorageTab(event) {
	currencies.forEach(currency => {
		let value = $("#storageTab" + currency).val();
		localStorage.setItem("storage" + currency, value);
		$("#storage" + currency).val(value);
		$("#labelStorageTab" + currency).text(Number(value).toLocaleString());
		$("#labelStorage" + currency).text(Number(value).toLocaleString());
	})
}

function onChangeTint(event) {
	let totalTintEnemies = 0;
	let totalTintChallenges = 0;
	let totalTintAmber = 0;
	let totalTintDungeon = 0;
	let rankingEnemies = [];
	let rankingChallenges = [];
	let rankingAmber = [];
	let rankingDungeon = [];
	tintList.forEach(skin => {
		if (skin[2] != 0) {
			localStorage.setItem(skin[0] + "TintEnemies", $("#in" + skin[0] + "TintEnemies").val());
			$("#label" + skin[0] + "TintEnemies").text(Number($("#in" + skin[0] + "TintEnemies").val()).toLocaleString());
			if ($("#in" + skin[1] + "Stars").val() == 0) {
				$("#in" + skin[0] + "TintEnemies").parent().parent().removeClass().addClass("Unobtained");
			} else if ($("#in" + skin[0] + "TintEnemies").val() >= skin[2]) {
				$("#in" + skin[0] + "TintEnemies").parent().parent().removeClass().addClass("Complete");
				$("#hideTintCheckbox").prop("checked", localStorageGetItem("HideTint", 'false') == 'true').change();
			} else {
				$("#in" + skin[0] + "TintEnemies").parent().parent().removeClass();
				totalTintEnemies += $("#in" + skin[0] + "TintEnemies").val() - skin[2];
				tintPush(rankingEnemies,$("#in" + skin[0] + "TintEnemies").val() - skin[2], skin[1]);
			}
		}
		if (skin[3] != 0) {
			localStorage.setItem(skin[0] + "TintChallenges", $("#in" + skin[0] + "TintChallenges").val());
			$("#label" + skin[0] + "TintChallenges").text(Number($("#in" + skin[0] + "TintChallenges").val()).toLocaleString());
			if ($("#in" + skin[1] + "Stars").val() == 0) {
				$("#in" + skin[0] + "TintChallenges").parent().parent().removeClass().addClass("Unobtained");
			} else if ($("#in" + skin[0] + "TintChallenges").val() >= skin[3]) {
				$("#in" + skin[0] + "TintChallenges").parent().parent().removeClass().addClass("Complete");
				$("#hideTintCheckbox").prop("checked", localStorageGetItem("HideTint", 'false') == 'true').change();
			} else {
				$("#in" + skin[0] + "TintChallenges").parent().parent().removeClass();
				totalTintChallenges += $("#in" + skin[0] + "TintChallenges").val() - skin[3];
				tintPush(rankingChallenges,$("#in" + skin[0] + "TintChallenges").val() - skin[3], skin[1]);
			}
		}
		if (skin[4] != 0) {
			localStorage.setItem(skin[0] + "TintAmber", $("#in" + skin[0] + "TintAmber").val());
			$("#label" + skin[0] + "TintAmber").text(Number($("#in" + skin[0] + "TintAmber").val()).toLocaleString());
			if ($("#in" + skin[1] + "Stars").val() == 0) {
				$("#in" + skin[0] + "TintAmber").parent().parent().removeClass().addClass("Unobtained");
			} else if ($("#in" + skin[0] + "TintAmber").val() >= skin[4]) {
				$("#in" + skin[0] + "TintAmber").parent().parent().removeClass().addClass("Complete");
				$("#hideTintCheckbox").prop("checked", localStorageGetItem("HideTint", 'false') == 'true').change();
			} else {
				$("#in" + skin[0] + "TintAmber").parent().parent().removeClass();
				totalTintAmber += $("#in" + skin[0] + "TintAmber").val() - skin[4];
				tintPush(rankingAmber,$("#in" + skin[0] + "TintAmber").val() - skin[4], skin[1]);
			}
		}
		if (skin[5] != 0) {
			localStorage.setItem(skin[0] + "TintDungeon", $("#in" + skin[0] + "TintDungeon").val());
			$("#label" + skin[0] + "TintDungeon").text(Number($("#in" + skin[0] + "TintDungeon").val()).toLocaleString());
			if ($("#in" + skin[1] + "Stars").val() == 0) {
				$("#in" + skin[0] + "TintDungeon").parent().parent().removeClass().addClass("Unobtained");
			} else if ($("#in" + skin[0] + "TintDungeon").val() >= skin[5]) {
				$("#in" + skin[0] + "TintDungeon").parent().parent().removeClass().addClass("Complete");
				$("#hideTintCheckbox").prop("checked", localStorageGetItem("HideTint", 'false') == 'true').change();
			} else {
				$("#in" + skin[0] + "TintDungeon").parent().parent().removeClass();
				totalTintDungeon += $("#in" + skin[0] + "TintDungeon").val() - skin[5];
				tintPush(rankingDungeon,$("#in" + skin[0] + "TintDungeon").val() - skin[5], skin[1]);
			}
		}
	})
	rankingEnemies   .sort((a, b) => a[0] - b[0]);
	rankingChallenges.sort((a, b) => a[0] - b[0]);
	rankingAmber     .sort((a, b) => a[0] - b[0]);
	rankingDungeon   .sort((a, b) => a[0] - b[0]);
	let optimalTintEnemies    = 0;
	let optimalTintChallenges = 0;
	let optimalTintAmber      = 0;
	let optimalTintDungeon    = 0;
	for (let i = 0; i < rankingEnemies.length; i += 3) {
		optimalTintEnemies += rankingEnemies[i][0];
		if (i + 0 < rankingEnemies.length) giveTintGroup(rankingEnemies[i + 0][1], "TintEnemies", i);
		if (i + 1 < rankingEnemies.length) giveTintGroup(rankingEnemies[i + 1][1], "TintEnemies", i);
		if (i + 2 < rankingEnemies.length) giveTintGroup(rankingEnemies[i + 2][1], "TintEnemies", i);
	}
	for (let i = 0; i < rankingChallenges.length; i += 3) {
		optimalTintChallenges += rankingChallenges[i][0];
		if (i + 0 < rankingChallenges.length) giveTintGroup(rankingChallenges[i + 0][1], "TintChallenges", i);
		if (i + 1 < rankingChallenges.length) giveTintGroup(rankingChallenges[i + 1][1], "TintChallenges", i);
		if (i + 2 < rankingChallenges.length) giveTintGroup(rankingChallenges[i + 2][1], "TintChallenges", i);
	}
	for (let i = 0; i < rankingAmber.length; i += 3) {
		optimalTintAmber += rankingAmber[i][0];
		if (i + 0 < rankingAmber.length) giveTintGroup(rankingAmber[i + 0][1], "TintAmber", i);
		if (i + 1 < rankingAmber.length) giveTintGroup(rankingAmber[i + 1][1], "TintAmber", i);
		if (i + 2 < rankingAmber.length) giveTintGroup(rankingAmber[i + 2][1], "TintAmber", i);
	}
	for (let i = 0; i < rankingDungeon.length; i += 3) {
		optimalTintDungeon += rankingDungeon[i][0];
		if (i + 0 < rankingDungeon.length) giveTintGroup(rankingDungeon[i + 0][1], "TintDungeon", i);
		if (i + 1 < rankingDungeon.length) giveTintGroup(rankingDungeon[i + 1][1], "TintDungeon", i);
		if (i + 2 < rankingDungeon.length) giveTintGroup(rankingDungeon[i + 2][1], "TintDungeon", i);
	}
	$("#outTotalTintEnemies")     .text((totalTintEnemies      * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outTotalTintChallenges")  .text((totalTintChallenges   * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outTotalTintAmber")       .text((totalTintAmber        * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outTotalTintDungeon")     .text((totalTintDungeon      * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outOptimalTintEnemies")   .text((optimalTintEnemies    * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outOptimalTintChallenges").text((optimalTintChallenges * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outOptimalTintAmber")     .text((optimalTintAmber      * -1).toLocaleString(undefined, { signDisplay: "negative" }));
	$("#outOptimalTintDungeon")   .text((optimalTintDungeon    * -1).toLocaleString(undefined, { signDisplay: "negative" }));
}

function giveTintGroup(pet, tint, index) {
	tintList.forEach(skin => {
		if (skin[1] == pet)
			$("#in" + skin[0] + tint).parent().parent().removeClass().addClass("Group" + ((index / 3) + 1));
	})
}

function tintPush(ranking, value, pet) {
	const index = ranking.findIndex(element => element[1] == pet);
	if (index !== -1) ranking.splice(index, 1);
	ranking.push([value, pet]);
}

function calcMedals(bond) {
	let result = 0;
	for (let s = Number(bond); s < $("#PetBondCap").val(); s++) {
		result += lookUpMedalsTimeFeathers[s][0];
	}
	return result;
}

function calcMedalsSpent(bond) {
	let result = 0;
	for (let s = 0; s < Number(bond); s++) {
		result += lookUpMedalsTimeFeathers[s][0];
	}
	return result;
}

function calcTime(bond) {
	let result = 0;
	for (let s = Number(bond); s < $("#PetBondCap").val(); s++) {
		result += lookUpMedalsTimeFeathers[s][1];
	}
	return result;
}

function calcFeathers(stars) {
	let result = 0;
	for (let s = Number(stars); s < $("#PetStarCap").val(); s++) {
		result += lookUpMedalsTimeFeathers[s][2];
	}
	return result;
}

function calcDust(stars, rarity) {
	let result = 0;
	let rarityIndex = 0;
	switch (rarity) {
		case "Rare": rarityIndex = 0; break;
		case "Epic": rarityIndex = 1; break;
		case "Legendary": rarityIndex = 2; break;
	}
	for (let s = Number(stars); s < $("#HeroStarCap").val(); s++) {
		result += lookUpDustRareEpicLegendary[s][rarityIndex];
	}
	return result;
}

function calcExperience(level) {
	let result = 0;
	for (let s = Number(level); s < $("#HeroLevelCap").val(); s++) {
		result += heroLevelUpExperienceCost[s];
	}
	return result;
}

function calcCumulatedExperience(level) {
	let result = 0;
	for (let s = 0; s < Number(level); s++) {
		result += heroLevelUpExperienceCost[s];
	}
	return result;
}

function calcAmber(item, lvl) {
	let result = 0;
	for (let s = Number(lvl); s < lookUpEquipments[item].length; s++) {
		result += lookUpEquipments[item][s][lookUpEquipments_PRICE];
	}
	return result;
}

function calcAmberSpent(item, lvl) {
	let result = 0;
	for (let s = 0; s < Number(lvl); s++) {
		result += lookUpEquipments[item][s][lookUpEquipments_PRICE];
	}
	return result;
}

function localStorageGetItem(key, value) {
    const storage = localStorage.getItem(key);
	if (storage == null ||
		storage == 'NaN' ||
		storage == '' ||
		storage == 'undefined' ||
		storage == undefined) {
		//console.log("Getting default value for " + key);
		return value;
	}
	return storage;
}

function formatTime(secs) {
	if (Number(secs) == 0) return "00h 00m 00s";
	var sec_num = parseInt(secs, 10);
	var hours = Math.floor(sec_num / 3600);
	var minutes = Math.floor(sec_num / 60) % 60;
	var seconds = sec_num % 60;

	result = [hours, minutes, seconds]
		.map(v => v < 10 ? "0" + v : v)
		.filter((v, i) => v !== "00" || i > 0);

	return result[0].toLocaleString() + "h " + result[1] + "m " + result[2] + "s";
}

function getPetClass(test) {
	let result = "";
	petList.forEach(pet => {
		if (pet[petList_NAME] == test) result = pet[petList_TYPE];
	});
	return result;
}

function tab(id) {
	localStorage.setItem("Tab", id);
    const ids = ['pet', 'hero', 'equipment', 'tint', 'storage'];

    ids.forEach(test => {
        if (test === id) {
            $("#" + id + "Table").show();
            $("#" + id + "TabButton").addClass("selected");
        } else {
            $("#" + test + "Table").hide();
            $("#" + test + "TabButton").removeClass("selected");
        }
    });
}

function hidePet(event) {
	petList.forEach(pet => {
		if ($("#in" + pet[petList_NAME] + "Stars").val() == 0) {
			localStorage.setItem("HidePet", event.target.checked);
			$("#in" + pet[petList_NAME] + "Stars").parent().parent().toggle(!event.target.checked);
		}
	})
	onChangePetBond();
	onChangePetStars();
}

function hidePetFav(event) {
	let pets = $("#petTable tr a")
	pets.each(i => {
		jQuery(pets[i].parentElement.parentElement)
			.toggle(!event.target.checked || pets[i].text == "★");
	})
	onChangePetBond();
	onChangePetStars();
}

function hideHero(event) {
	heroList.forEach(hero => {
		if ($("#in" + hero[heroList_NAME] + "Stars").val() == 0) {
			localStorage.setItem("HideHero", event.target.checked);
			$("#in" + hero[heroList_NAME] + "Stars").parent().parent().toggle(!event.target.checked);
		}
	})
	onChangeHeroStars();
	onChangeHeroLevels();
}

function hideHeroFav(event) {
	let heroes = $("#heroTable tr a");
	heroes.each(i => {
		jQuery(heroes[i].parentElement.parentElement)
			.toggle(!event.target.checked || heroes[i].text == "★");
	})
	onChangeHeroStars();
	onChangeHeroLevels();
}

function hideTint(event) {
	let checked = event.target.checked;
	localStorage.setItem("HideTint", checked);
	tintList.forEach(tint => {
		let complete = true;
		if (tint[tintList_ENEMY_COST] != 0) {
			if (Number($("#in" + tint[tintList_NAME] + "TintEnemies").val()) < tint[tintList_ENEMY_COST]) {
				complete = false;
			}
		}
		if (tint[tintList_CHALLENGE_COST] != 0) {
			if (Number($("#in" + tint[tintList_NAME] + "TintChallenges").val()) < tint[tintList_CHALLENGE_COST]) {
				complete = false;
			}
		}
		if (tint[tintList_AMBER_COST] != 0) {
			if (Number($("#in" + tint[tintList_NAME] + "TintAmber").val()) < tint[tintList_AMBER_COST]) {
				complete = false;
			}
		}
		if (tint[tintList_DUNGEON_COST] != 0) {
			if (Number($("#in" + tint[tintList_NAME] + "TintDungeon").val()) < tint[tintList_DUNGEON_COST]) {
				complete = false;
			}
		}
		$("#tintTable label:contains('" + tint[tintList_NAME] + "')").parent().parent().toggle(!(complete && checked));
		$(".Complete").css("opacity", checked? 0.31415926 : 1);
	})
}

function hideUnobtainedTint(event) {
	let checked = event.target.checked;
	localStorage.setItem("HideUnobtainedTint", checked);
	$("#tintTable tr").toggle(true);
	$(".Unobtained").parent().toggle(!checked);
}

function noFunMode() {
	localStorage.setItem("noFunMode", 'true');
	$("body").addClass("noFunMode");
	$("#noFunButton").off("click").on("click", funMode);
}

function funMode() {
	localStorage.setItem("noFunMode", 'false');
	$("body").removeClass("noFunMode");
	$("#noFunButton").off("click").on("click", noFunMode);
}

function exportData() {
	let csv = "Type,Name/Key,Val1,Val2,Val3,Val4,Val5\n";

	heroList.forEach(hero => {
		const name = hero[heroList_NAME];
		const rarity = hero[heroList_RARITY];
		const stars = localStorageGetItem(name + "Stars", "-");
		const level = localStorageGetItem(name + "Level", "-");

		csv += `HERO,${name},${stars},${level},-,-,${rarity}\n`;
	});

	petList.forEach(pet => {
		const name = pet[petList_NAME];
		const stars = localStorageGetItem(name + "Stars", "-");
		const bond = localStorageGetItem(name + "Bond", "-");

		csv += `PET,${normalizePetName(name)},${stars},${bond},-,-,\n`;
	});

	Object.keys(lookUpEquipments).forEach(item => {
		const bonus = Number(localStorageGetItem(item + "Bonus", 0));

		let lvl = 0;
		for (let i = 0; i < lookUpEquipments[item].length; i++) {
			if (lookUpEquipments[item][i][lookUpEquipments_BONUS] == bonus) {
				lvl = i;
				break;
			}
		}

		csv += `EQUIPMENT,${item},${lvl},,,,\n`;
	});

	downloadCSV(csv);
}

function downloadCSV(content) {
	const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);

	const a = document.createElement("a");
	a.href = url;
	a.download = "TapNinjaData.csv";
	a.click();

	URL.revokeObjectURL(url);
}

function normalizePetName(name) {
	switch (name) {
		case "Mouse":
		case "Capybara": return "Mouse/Capybara";
		case "Chicken":
		case "Duck": return "Chicken/Duck";
		case "Dragonling":
		case "LuckDragon": return "Dragonling/Luckdragon";
		case "Parrot":
		case "Peafowl": return "Parrot/Peafowl";
		case "Dog":
		case "Wolf": return "Dog/Wolf";
		default: return name;
	}
}

function importData(jsonString) {
	const data = JSON.parse(jsonString);

	localStorage.clear();

	Object.keys(data).forEach(key => {
		localStorage.setItem(key, data[key]);
	});

	location.reload();
}

function exportJSON() {
	const data = {};

	for (let i = 0; i < localStorage.length; i++) {
		const key = localStorage.key(i);
		data[key] = localStorage.getItem(key);
	}

	const json = JSON.stringify(data);

	downloadJSON(json);
}

function downloadJSON(content) {
	const blob = new Blob([content], { type: "application/json;charset=utf-8;" });
	const url = URL.createObjectURL(blob);

	const a = document.createElement("a");
	a.href = url;
	a.download = "TapNinjaSave.json";
	a.click();

	URL.revokeObjectURL(url);
}

function importGameData(csvString) {
	let lines = csvString.split('\n');
	lines.forEach(line => {
		let cells = line.split(",");
		if (line.startsWith("HERO")){
			localStorage.setItem(heroID[Number(cells[1])]+"Stars", Number(cells[3]));
			localStorage.setItem(heroID[Number(cells[1])]+"Level", Number(cells[4]));
		}
		if (line.startsWith("PET")){
			localStorage.setItem(petID[Number(cells[1])]+"Stars", Number(cells[3]));
			localStorage.setItem(petID[Number(cells[1])]+"Bond", Number(cells[4]));
		}
		if (line.startsWith("VIP_LEGENDARY_ITEM")){
			console.log(cells);
			for (i = 1; i < cells.length; i++){
				let legendary = Object.keys(lookUpEquipments)[i-1];
				localStorage.setItem(legendary + "Bonus", lookUpEquipments[legendary][Number(cells[i])][lookUpEquipments_BONUS]);
			}
		}
	});
	
	location.reload();
}

function copyAndImportFile(event) {
	let isWindows = navigator.userAgentData?.platform === "Windows"	|| navigator.userAgent.includes("Windows");
	if (isWindows) {
		navigator.clipboard.writeText("%USERPROFILE%\\AppData\\LocalLow\\Broken Glass\\Tap Ninja");
	}
	$('#importGameFile').click();
}

$(document).ready(start());
