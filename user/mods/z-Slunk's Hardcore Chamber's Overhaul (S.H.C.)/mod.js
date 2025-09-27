var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
class Mod {
    postDBLoad(container) {
        const databaseServer = container.resolve("DatabaseServer");
        const tables = databaseServer.getTables();
		//locales
		function setLocale(item, { name, shortName, description }) {
			const itemId = typeof item === "string" ? item : item._id;  // accept string or object
			const enLocales = tables.locales.global["en"];

			if (name) {
				enLocales[itemId] = name;
				enLocales[itemId + " Name"] = name;
			}
			if (shortName) {
				enLocales[itemId + " ShortName"] = shortName;
			}
			if (description) {
				enLocales[itemId + " Description"] = description;
			}
		}
        //holster
		const inventory = tables.templates.items["55d7217a4bdc2d86028b456d"];
		// pistols
		// 4.6X30 HK
		const rev46 = tables.templates.items["66839591f4d0cba7b041b2af"];
		const rev46drum = tables.templates.items["666a1b2c4f5e7b8a9c1d2e3f"];
		const tt46 = tables.templates.items["5b3b713c5acfc4330140bd8d"];
        const ttmag = tables.templates.items["571a29dc2459771fb2755a6a"];
		const cz46 = tables.templates.items["669fa3f88abd2662d80eee77"];
		const ucp = tables.templates.items["68433b58a8f9a618b11082d4"];
		const fn46 = tables.templates.items["5d67abc1a4b93614ec50137f"];
        const fnmag = tables.templates.items["5d3eb5eca4b9363b1f22f8e4"];
		// 5.7X28 FN
		const rev57 = tables.templates.items["67f425638b8cbfdc0cd1b5f2"];
		const rev57drum = tables.templates.items["666a1b2d4f5e7b8a9c1d2e40"];
		const tt57 = tables.templates.items["571a12c42459771f627b58a0"];
		const cz57 = tables.templates.items["669fa39b48fc9f8db6035a0c"];
		const ucp57 = tables.templates.items["668fe5a998b5ad715703ddd6"];
		const ucpmag = tables.templates.items["68433b836de7d8ce99c642c6"];
		const fn57 = tables.templates.items["5d3eb3b0a4b93615055e84d2"];
		// 7.62X25 TT
		const rev33 = tables.templates.items["020020195195F95556000000"];
		const rev33drum = tables.templates.items["666a1b2e4f5e7b8a9c1d2e41"];
		const m1911 = tables.templates.items["5e81c3cbac2bb513793cdc75"];
		const wilsonmag = tables.templates.items["5f3e77b26cda304dcc634057"];
		const cz33 = tables.templates.items["59f98b4986f7746f546d2cef"];
		const cz33mag = tables.templates.items["59f99a7d86f7745b134aa97b"];
		const udav = tables.templates.items["68677d09339b397ed3d37522"];
		const udavmag = tables.templates.items["68677d6e0eeee2ef7f1f4576"];
		const fnx = tables.templates.items["6868377c7bb1c07772467ee7"];
		const fnxmag = tables.templates.items["686838eb0859ea2bd8e18c5f"];
		// 9X18 MK
        const PM = tables.templates.items["5448bd6b4bdc2dfc2f8b4569"];
        const PMmag1 = tables.templates.items["5448c12b4bdc2d02308b456f"];
        const PMmag2 = tables.templates.items["a10805748f12422327de49a8"];
        const pl15 = tables.templates.items["602a9740da11d6478d5a06dc"];
        const PL15mag = tables.templates.items["602286df23506e50807090c6"];
		const viper18 = tables.templates.items["684b257022b8260501141308"];
        const viper18mag = tables.templates.items["684e0c09f79c6ec37bba1cca"];
		const m92fs = tables.templates.items["6868d249cdee524f8c0ba45f"];
		const apb = tables.templates.items["5abccb7dd8ce87001773e277"];
		const gmk = tables.templates.items["684e0b554db15cdca601b0eb"];
        const gmkmag1 = tables.templates.items["63076701a987397c0816d21b"];
        const gmkmag2 = tables.templates.items["630767c37d50ff5e8a1ea71a"];
		// 9X19 PR
		const PMt = tables.templates.items["579204f224597773d619e051"];
		const cz19 = tables.templates.items["6661012d16fbd2fb75408f87"];
		const m9 = tables.templates.items["5cadc190ae921500103bb3b6"];
        const m9mag1 = tables.templates.items["5cadc2e0ae9215051e1c21e7"];
		const m9mag2 = tables.templates.items["676176b762e0497044079f49"];
		const m9mag3 = tables.templates.items["6868d3e47515a679f2e06288"];
		const viper19 = tables.templates.items["684c82392d2fcfb8cf184096"];
		const viper19mag = tables.templates.items["684c82b542181ad26bb14ba7"];
		const aps = tables.templates.items["5a17f98cfcdbcb0980087290"];
        const apsmag = tables.templates.items["5a17fb03fcdbcbcae668728f"];
		const g18 = tables.templates.items["5b1fa9b25acfc40018633c01"];
		// 9X21 GZ
		const c9 = tables.templates.items["679f2453d1970258c1df3fce"];
		const c9mag = tables.templates.items["679f24edc0aba3ffa139b03f"];
		const cz21 = tables.templates.items["67748ec2e6a045dc97e2f978"];
		const czmag = tables.templates.items["666101d005b02d7b36e6e958"];
		const p226 = tables.templates.items["56d59856d2720bd8418b456a"];
		const p226mag1 = tables.templates.items["56d59948d2720bb7418b4582"];
        const p226mag2 = tables.templates.items["5c920e902e221644f31c3c99"];
		const prod21 = tables.templates.items["675ceb83e25d80bc676e15a6"];
		const prod21mag = tables.templates.items["684b261ee900b79b5be17c74"];
		const m93 = tables.templates.items["668c6ff6f33192aa270aa53a"];
		const g1719 = tables.templates.items["5a7ae0c351dfba0017554310"];
        const g1719mag1 = tables.templates.items["5a718b548dc32e000d46d262"];
        const g1719mag2 = tables.templates.items["630769c4962d0247b029dc60"];
		const g1719mag3 = tables.templates.items["5a718f958dc32e00094b97e7"];
		// 10.2x22 .40 S&W
		const rev10 = tables.templates.items["66015072e9f84d5680039678"];
		const rev10mag = tables.templates.items["619f54a1d25cbd424731fb99"];
		const pb = tables.templates.items["56e0598dd2720bb5668b45a6"];
		const grach = tables.templates.items["576a581d2459771e7b1bc4f1"];
        const grachmag = tables.templates.items["576a5ed62459771e9c2096cb"];
		const prod40 = tables.templates.items["665fe0e865683281eb8e7ed6"];
		const prodmag = tables.templates.items["665fe5ed631d6b7dfcd7a4a9"];
		const g22 = tables.templates.items["6850956dcf12c18a4d8ed9ab"];
		const x9 = tables.templates.items["6761b213607f9a6f79017d52"];
		const x9mag1 = tables.templates.items["6761b213607f9a6f79017d59"];
		const x9mag2 = tables.templates.items["6761b213607f9a6f79017d63"];
		// 11.4x23 .45 ACP
		const REV45mag = tables.templates.items["624c3074dbbd335e8e6becf3"];
        const REV45 = tables.templates.items["624c2e8614da335f1e034d8c"];
		const m45 = tables.templates.items["5f36a0e5fbf956000b716b65"];
		const usp = tables.templates.items["6193a720f8ee7e52e42109ed"];
		const uspmag = tables.templates.items["6193d338de3cdf1d2614a6fc"];
		const p320 = tables.templates.items["6851b6e2af2384018031916b"];
		const p320mag = tables.templates.items["6851bb61df6b0ce4f48bc269"];
		const g19x = tables.templates.items["63088377b5cd696784087147"];
		const xc = tables.templates.items["68452c3da87156b67d9ec538"];
		const xcmag1 = tables.templates.items["68452ea1e41a7fbeb0b2ff4e"];
		const xcmag2 = tables.templates.items["68452ec3db6152a97e5f902a"];
		// 9x33 .357 MGN
		const REV357 = tables.templates.items["61a4c8884f95bc3b2c5dc96f"];
		const grizz357 = tables.templates.items["677c9a47baecf3c4b2453365"];
		const grizzmag1 = tables.templates.items["677ca700833bedda3926e5c4"];
		const grizzmag2 = tables.templates.items["677c9e00a9432b8c3a019a15"];
		const eagle357 = tables.templates.items["669fa409933e898cce0c2166"];
		// 12.7x33 .50 AE
		const REV50mag = tables.templates.items["665154c4019e9e7d5ad6d0cc"];
        const REV50 = tables.templates.items["665152810b4c784f2258d7d0"];
        const grizz50 = tables.templates.items["677ca334da2787e0538c882d"];
		const eagle50 = tables.templates.items["669fa3d876116c89840b1217"];
		// SPECIALS
		const pistolbolt = tables.templates.items["5bfd297f0db834001a669119"];
		const pistolboltmag = tables.templates.items["66015dc4aaad2f54cb04c56a"];
		// shotguns///////////
		// 20g
		const rev20 = tables.templates.items["633ec7c2a6918cb895019c6c"];
        const rev20mag = tables.templates.items["633ec6ee025b096d320a3b15"];
		const serbu = tables.templates.items["6761b213607f9a6f79017d23"];
		const serbumag = tables.templates.items["683222ec8d737be9715552a9"];
		const toz = tables.templates.items["5a38e6bac4a2826c6e06d79b"];
		const mp133 = tables.templates.items["54491c4f4bdc2db1078b4568"];
		const mp133mag1 = tables.templates.items["56deee15d2720bee328b4567"];
		const mp133mag2 = tables.templates.items["55d484b44bdc2d1d4e8b456d"];
		const mp133mag3 = tables.templates.items["55d485804bdc2d8c2f8b456b"];
		const mossberg = tables.templates.items["5e870397991fd70db46995c8"];
		const mossbergmag = tables.templates.items["5e87080c81c4ed43e83cefda"];
		const auto5 = tables.templates.items["669fca7f9ed4916116c76d5e"];
		const auto5mag1 = tables.templates.items["669fcb6ed34f850baaa66446"];
		const auto5mag2 = tables.templates.items["6840eb96a62a326f79b6f8e8"];
		const auto5mag3 = tables.templates.items["669fcf5d38f1b8ba9bd0ff6c"];
		const mp155 = tables.templates.items["606dae0ab0e443224b421bb7"];
		const mp155mag1 = tables.templates.items["6076c87f232e5a31c233d50e"];
		const mp155mag2 = tables.templates.items["56deeefcd2720bc8328b4568"];
		const saiga20 = tables.templates.items["674fe9a75e51f1c47c04ec23"];
		const saiga20mag1 = tables.templates.items["57616a9e2459773c7a400234"];
		const saiga20mag2 = tables.templates.items["5a966f51a2750c00156aacf6"];
		const saiga20mag3 = tables.templates.items["5cf8f3b0d7f00c00217872ef"];
		const saiga20mag4 = tables.templates.items["674fe8f6f34d761ab8020cc8"];
		const jak12 = tables.templates.items["023023A12A12A12000000000"];
		const jak12mag1 = tables.templates.items["02F02FA12A12080800000000"];
		const jak12mag2 = tables.templates.items["02F02FA12A12202000000000"];
		const jak12mag3 = tables.templates.items["02F02FA12A12323200000000"];
		// 12g
        const sawed12 = tables.templates.items["64748cb8de82c85eaf0a273a"];
		const mts12 = tables.templates.items["60db29ce99594040e04c4a27"];
		const m870 = tables.templates.items["5a7828548dc32e5a9c28b516"];
		const benelli = tables.templates.items["6259b864ebedf17603599e88"];
		const mp153 = tables.templates.items["56dee2bdd2720bc8328b4567"];
		const saiga12 = tables.templates.items["576165642459773c7a400233"];
		const aa12 = tables.templates.items["66ffa9b66e19cc902401c5e8"];
		// 6g 23mm
        const zid = tables.templates.items["67124dcfa3541f2a1f0e788b"];
		const mp43 = tables.templates.items["5580223e4bdc2d1c128b457f"];
		const ks23 = tables.templates.items["5e848cc2988a8701445df1e8"];
		const striker = tables.templates.items["668c68adb49c8d5089331ec9"];
		const strikermag = tables.templates.items["668c68b1e0d0f96066595fa2"];
		const ksg12 = tables.templates.items["66ce63fe2fce038160aa9ac6"];
		const ksg12mag = tables.templates.items["66ce64029424740723b70288"];
		// 1g 40mm
		// SMG's//////////////
		// 4.6X30 HK
		const looty46 = tables.templates.items["683df636e1e3fa1bf165f7ed"];
		const looty46mag1 = tables.templates.items["67f4468ed11366239967ae80"];
		const looty46mag2 = tables.templates.items["67f4474195c2cf6ca66af881"];
		const looty46mag3 = tables.templates.items["66992725ae08c5c29e0c4f9a"];
		const p90hk = tables.templates.items["020020AACBBA1A0000000000"];
		const p90mag1 = tables.templates.items["6699272a3c4fda6471005cc1"];
		const p90mag2 = tables.templates.items["d4fa8040a5b69d46bf8819e3"];
		const p90mag3 = tables.templates.items["5cc70093e4a949033c734312"];
		const mp7a1hk = tables.templates.items["5ba26383d4351e00334c93d9"];
		const iso46 = tables.templates.items["020020F151F1510000000000"];
		const superi46 = tables.templates.items["020020BEF1BEF10000000000"];
		const superimag1 = tables.templates.items["02F02FBEF1BEF15150000000"];
		const superimag2 = tables.templates.items["02F42FBEF1BEF40400000000"];
		// 5.7X28 FN
		const looty57 = tables.templates.items["022022C64C64000000000000"];
		const looty57mag1 = tables.templates.items["02F000C64C6402F000000000"];
		const looty57mag2 = tables.templates.items["02F111C64C64111000000000"];
		const looty57mag3 = tables.templates.items["5998529a86f774647f44f421"];
		const p90fn = tables.templates.items["5cc82d76e24e8d00134b4b83"];
		const mp7a2fn = tables.templates.items["5bd70322209c4d00d7167b8f"];
		const mp7mag1 = tables.templates.items["5ba264f6d4351e0034777d52"];
		const mp7mag2 = tables.templates.items["5ba2657ed4351e0035628ff2"];
		const mp7mag3 = tables.templates.items["5ba26586d4351e44f824b340"];
		const mp7mag4 = tables.templates.items["02f02faab7aab70000000000"];
		const iso57 = tables.templates.items["020020F154F1540000000000"];
		const superi57 = tables.templates.items["677ca3e62e9e964a11a55d8e"];
		// 7.62X25 TT
		const ppsh = tables.templates.items["5ea03f7400685063ec28bfa8"];
		const ppshmag1 = tables.templates.items["6881c0dd2f0aaea90068aa12"];
		const ppshmag2 = tables.templates.items["5ea034f65aad6446a939737e"];
		const srtt = tables.templates.items["020020AACBBCFB0000000000"];
		const srttmag1 = tables.templates.items["633a98eab8b0506e48497c1a"];
		const srttmag2 = tables.templates.items["62e153bcdb1a5c41971c1b5b"];
		const srttmag3 = tables.templates.items["687c41fb7d3612ea41c3a822"];
		const pp33 = tables.templates.items["59984ab886f7743e98271174"];
		const iso33 = tables.templates.items["020020F152F1520000000000"];
		const iso33mag1 = tables.templates.items["02F12FF152F1521110000000"];
		const iso33mag2 = tables.templates.items["02F02FF152F1520000000000"];
		const iso33mag3 = tables.templates.items["02F22FF152F1522220000000"];
		// 9X18 MK
		const kedrb = tables.templates.items["57f3c6bd24597738e730fa2f"];
		const kedrbsup = tables.templates.items["57f3c7e024597738ea4ba286"];
		const kedrmag1 = tables.templates.items["57d14e1724597714010c3f4b"];
		const kedrmag2 = tables.templates.items["57d1519e24597714373db79d"];
		const kedrmag3 = tables.templates.items["a483029913455f81127fd070"];
		const mp5k = tables.templates.items["5d2f0d8048f0356c925bc3b0"];
		const mp5charge1 = tables.templates.items["5d2f2d5748f03572ec0c0139"];
		const mp5charge2 = tables.templates.items["5926c32286f774616e42de99"];
		const mp5sdb = tables.templates.items["5926f2e086f7745aae644231"];
		const uzi18 = tables.templates.items["6680304edadb7aa61d00cef0"];
		const mp18 = tables.templates.items["5de7bd7bfd6b4e6e2276dc25"];
		const mp9mag1 = tables.templates.items["5de8ea8ffd6b4e6e2276dc35"];
		const mp9mag2 = tables.templates.items["5de8eaadbbaf010b10528a6d"];
		const mp9mag3 = tables.templates.items["5de8eac42a78646d96665d91"];
		const mp9mag4 = tables.templates.items["02f02faab9aab90000000000"];
		const iso18 = tables.templates.items["020020F150F1500000000000"];
		const iso18mag = tables.templates.items["0672adb8be2d7d5a552ab4f2"];
		// 9X19 PR
		const kedr = tables.templates.items["57d14d2524597714373db789"];
		const mp5 = tables.templates.items["5926bb2186f7744b1c6c6e60"];
		const mp5mag1 = tables.templates.items["5d2f213448f0355009199284"];
		const mp5mag2 = tables.templates.items["5926c3b286f774640d189b6b"];
		const mp5mag3 = tables.templates.items["ca525c0ecc13667bd1ef357c"];
		const mp5mag4 = tables.templates.items["5a351711c4a282000b1521a4"];
		const uzi19 = tables.templates.items["668e71a8dadf42204c032ce1"];
		const uzi9mag1 = tables.templates.items["668031ffe3e7eb26e8004cdd"];
		const uzi9mag2 = tables.templates.items["66866f4ec3d473265104f381"];
		const uzi9mag3 = tables.templates.items["66866f622a2296a8d9099639"];
		const uzi9mag4 = tables.templates.items["676176a162e0497044079f46"];
		const mp19 = tables.templates.items["5e00903ae9dc277128008b87"];
		const iso19 = tables.templates.items["020020F153F1530000000000"];
		const iso19mag = tables.templates.items["599860ac86f77436b225ed1a"];
		// 9X21 GZ
		const klin = tables.templates.items["57f4c844245977379d5c14d1"];
		const sr2m = tables.templates.items["62e14904c2699c0ec93adc47"];
		const saiga9 = tables.templates.items["59f9cabd86f7743a10721f46"];
		const saiga9mag1 = tables.templates.items["5c0673fb0db8340023300271"];
		const saiga9mag2 = tables.templates.items["5c0672ed0db834001b7353f3"];
		const saiga9mag3 = tables.templates.items["02f02bb19bb1945000000000"];
		const saiga9mag4 = tables.templates.items["6749c40822a2740bb408d066"];
		const stm9 = tables.templates.items["60339954d62c9b14ed777c06"];
		// 10.2x22 .40 S&W
		const uzi40 = tables.templates.items["6761b213607f9a6f79017cd8"];
		const uzi40mag1 = tables.templates.items["6761b213607f9a6f79017cdb"];
		const uzi40mag2 = tables.templates.items["6761b213607f9a6f79017cdc"];
		const uzi40mag3 = tables.templates.items["6830ce1ecee1ea420a42506a"];
		const ump40 = tables.templates.items["67b05e25d83f07b7b587c0b5"];
		const ump40mag1 = tables.templates.items["67b103c4de263ed687dc57df"];
		const ump40mag2 = tables.templates.items["67b05e48729b9634d308785b"];
		const ump40mag3 = tables.templates.items["67b103d5de03be3c18660473"];
		const vector40 = tables.templates.items["5fc3f2d5900b1d5091531e57"];
		const vector40mag = tables.templates.items["9a5e3fa7c8205cf253799070"];
		const scorpion40 = tables.templates.items["687afda52dc9fd6c0e14c602"];
		const scorpion40mag1 = tables.templates.items["6886543e0db4a816ef78a062"];
		const scorpion40mag2 = tables.templates.items["6881c0fa3be04213015b7e34"];
		const scorpion40mag3 = tables.templates.items["687c430e91f5db8685fbbae6"];
		const scorpion40mag4 = tables.templates.items["6888e4dd5a5e2e5dd16409f9"];
		// 11.4x23 .45 ACP
		const uzi45 = tables.templates.items["66992b349950f5f4cd06029f"];
		const uzi45mag1 = tables.templates.items["66992713ae08c5c29e0c4f97"];
		const uzi45mag2 = tables.templates.items["6699271b9950f5f4cd060299"];
		const uzi45mag3 = tables.templates.items["669927203c4fda6471005cbe"];
		const ump45 = tables.templates.items["5fc3e272f8b6a877a729eac5"];
		const ump45mag1 = tables.templates.items["5de8e8dafd6b4e6e2276dc32"];
		const ump45mag2 = tables.templates.items["064a8c271a037b0c6a1b86f5"];
		const vector45 = tables.templates.items["5fb64bc92b1b027b1f50bcf2"];
		const vector45dmag = tables.templates.items["02f02fec0ec0045045000000"];
		const mpx45 = tables.templates.items["58948c8e86f77409493f7266"];
		const mpx45mag1 = tables.templates.items["5c5db6552e2216001026119d"];
		const mpx45mag2 = tables.templates.items["5894a05586f774094708ef75"];
		const mpx45mag3 = tables.templates.items["5c5db6652e221600113fba51"];
		const mpx45mag4 = tables.templates.items["5c5db6742e2216000f1b2852"];
		// 9x33 .357 MGN
		// 12.7x33 .50 AE
		//gas masks
		const gp5 = tables.templates.items["5b432c305acfc40019478128"];
		const gp7 = tables.templates.items["60363c0c92ec1c31037959f5"];
		const tagilla1 = tables.templates.items["60a7ad2a2198820d95707a2e"];
		const tagilla2 = tables.templates.items["60a7ad3a0c5cb24b0134664a"];
		const glemask = tables.templates.items["62a09e08de7ac81993580532"];
		const shattmask = tables.templates.items["5b432b2f5acfc4771e1c6622"];
		const deathmask = tables.templates.items["6570aead4d84f81fd002a033"];
		const atommask = tables.templates.items["657089638db3adca1009f4ca"];
		const bosscap = tables.templates.items["60a7acf20c5cb24b01346648"];
		const redpaca = tables.templates.items["62a09d79de7ac81993580530"];
		// 9X21 ammo changes
		const SP21 = tables.templates.items["5a26abfac4a28232980eabff"];
		// 40 sw ammo changes
		const hp40 = tables.templates.items["6851a9c7efa6d303c471beb2"];
		const rt40 = tables.templates.items["6851add2caf8415c3bb32142"];
		const fmj40 = tables.templates.items["6851a7436b5a01959e6f54f9"];
		const pp40 = tables.templates.items["6851ab968c52422fbf785f59"];
		// 45 acp ammo changes
		const hds45 = tables.templates.items["5efb0fc6aeb21837e749c801"];
		const rip45 = tables.templates.items["5ea2a8e200685063ec28c05a"];
		const lt45 = tables.templates.items["5efb0d4f4bc50b58e81710f3"];
		const fmjj45 = tables.templates.items["5e81f423763d9f754677bf2e"];
		const ap45 = tables.templates.items["5efb0cabfb3e451d70735af5"];
		///////////////////////////////////////---------------------------------------------------------------------//
		//SP21 ammo
        SP21._props.Damage = 50;
		SP21._props.PenetrationPower = 24;
		//hp40 ammo
        hp40._props.Damage = 75;
		hp40._props.PenetrationPower = 21;
		//rt40 ammo
        rt40._props.Damage = 56;
		rt40._props.PenetrationPower = 23;
		//fmj40 ammo
        fmj40._props.Damage = 60;
		fmj40._props.PenetrationPower = 39;
		//pp40 ammo
        pp40._props.Damage = 62;
		pp40._props.PenetrationPower = 54;
		//hds45 ammo
        hds45._props.Damage = 80;
		//rip45 ammo
        rip45._props.Damage = 75;
		//lt45 ammo
        lt45._props.Damage = 60;
		//fmjj45 ammo
        fmjj45._props.Damage = 68;
		//ap45 ammo
        ap45._props.Damage = 66;
		//gp5 gas
        gp5._props.ConflictingItems = [];
		gp5._props.armorColliders = [
			"Eyes",
			"Jaw",
			"HeadCommon"
		];
		gp5._props.armorClass = 5;
		gp5._props.ArmorType = "light";
		gp5._props.BlocksEarpiece = false;
		gp5._props.BlocksEyewear = false;
		gp5._props.BlocksFaceCover = false;
		gp5._props.BlocksHeadwear = false;
		gp5._props.Durability = 60;
		//gp7 gas
        gp7._props.ConflictingItems = [];
		gp7._props.armorColliders = [
			"Eyes",
			"Jaw",
			"HeadCommon"
		];
		gp7._props.armorClass = 6;
		gp7._props.ArmorType = "light";
		gp7._props.BlocksEarpiece = false;
		gp7._props.BlocksEyewear = false;
		gp7._props.BlocksFaceCover = false;
		gp7._props.BlocksHeadwear = false;
		gp7._props.Durability = 80;
		//tagilla1 gas
        tagilla1._props.ConflictingItems = [];
		tagilla1._props.armorClass = 9;
		tagilla1._props.BlocksEarpiece = false;
		tagilla1._props.BlocksEyewear = false;
		tagilla1._props.BlocksFaceCover = false;
		tagilla1._props.BlocksHeadwear = false;
        //tagilla2 gas
        tagilla2._props.ConflictingItems = [];
		tagilla2._props.armorClass = 9;
		tagilla2._props.BlocksEarpiece = false;
		tagilla2._props.BlocksEyewear = false;
		tagilla2._props.BlocksFaceCover = false;
		tagilla2._props.BlocksHeadwear = false;
		//glemask gas
        glemask._props.ConflictingItems = [];
		glemask._props.armorClass = 4;
		glemask._props.BlocksEarpiece = false;
		glemask._props.BlocksEyewear = false;
		glemask._props.BlocksFaceCover = false;
		glemask._props.BlocksHeadwear = false;
		//shattmask gas
        shattmask._props.ConflictingItems = [];
		shattmask._props.armorClass = 5;
		shattmask._props.BlocksEarpiece = false;
		shattmask._props.BlocksEyewear = false;
		shattmask._props.BlocksFaceCover = false;
		shattmask._props.BlocksHeadwear = false;
		//deathmask gas
        deathmask._props.ConflictingItems = [];
		deathmask._props.armorClass = 6;
		deathmask._props.BlocksEarpiece = false;
		deathmask._props.BlocksEyewear = false;
		deathmask._props.BlocksFaceCover = false;
		deathmask._props.BlocksHeadwear = false;
		//atommask gas
        atommask._props.ConflictingItems = [];
		atommask._props.armorClass = 7;
		atommask._props.BlocksEarpiece = false;
		atommask._props.BlocksEyewear = false;
		atommask._props.BlocksFaceCover = false;
		atommask._props.BlocksHeadwear = false;
		//bosscap gas
        bosscap._props.ConflictingItems = [];
		bosscap._props.armorColliders = [
			"HeadCommon"
		];
		bosscap._props.armorClass = 6;
		bosscap._props.ArmorType = "light";
		bosscap._props.BlocksEarpiece = false;
		bosscap._props.BlocksEyewear = false;
		bosscap._props.BlocksFaceCover = false;
		bosscap._props.BlocksHeadwear = false;
		bosscap._props.Durability = 30;
		//redpaca armor
		redpaca._props.Slots = [
			{
			  "_id": "65539be98dd65babad098050",
			  "_mergeSlotWithChildren": true,
			  "_name": "Soft_armor_front",
			  "_parent": "62a09d79de7ac81993580530",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "65703d866584602f7d057a8a"
					],
					"Plate": "65703d866584602f7d057a8a",
					"armorColliders": [
					  "RibcageLow",
					  "RibcageUp"
					],
					"armorPlateColliders": [],
					"bluntDamageReduceFromSoftArmor": false,
					"locked": true
				  }
				]
			  },
			  "_proto": "64479fdf9731c8fadc0642c1",
			  "_required": true
			},
			{
			  "_id": "657040eced97862163088e30",
			  "_mergeSlotWithChildren": true,
			  "_name": "Soft_armor_back",
			  "_parent": "62a09d79de7ac81993580530",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "65703fa06584602f7d057a8e"
					],
					"Plate": "65703fa06584602f7d057a8e",
					"armorColliders": [
					  "SpineDown",
					  "SpineTop"
					],
					"armorPlateColliders": [],
					"bluntDamageReduceFromSoftArmor": false,
					"locked": true
				  }
				]
			  },
			  "_proto": "64479fdf9731c8fadc0642c1",
			  "_required": true
			},
			{
			  "_id": "657041154e67e8ec7a0d266f",
			  "_mergeSlotWithChildren": true,
			  "_name": "Soft_armor_left",
			  "_parent": "62a09d79de7ac81993580530",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "65703fe46a912c8b5c03468b"
					],
					"Plate": "65703fe46a912c8b5c03468b",
					"armorColliders": [
					  "LeftSideChestDown"
					],
					"armorPlateColliders": [],
					"bluntDamageReduceFromSoftArmor": false,
					"locked": true
				  }
				]
			  },
			  "_proto": "64479fdf9731c8fadc0642c1",
			  "_required": true
			},
			{
			  "_id": "6570413e6584602f7d057ace",
			  "_mergeSlotWithChildren": true,
			  "_name": "soft_armor_right",
			  "_parent": "62a09d79de7ac81993580530",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "657040374e67e8ec7a0d261c"
					],
					"Plate": "657040374e67e8ec7a0d261c",
					"armorColliders": [
					  "RightSideChestDown"
					],
					"armorPlateColliders": [],
					"bluntDamageReduceFromSoftArmor": false,
					"locked": true
				  }
				]
			  },
			  "_proto": "64479fdf9731c8fadc0642c1",
			  "_required": true
			}
		];
		//////////SMG'S-----------------------------------------------------------------------------------------------
		// 11.4x23 .45/////////////////////////////////////////////////////////////////////////////////
		// mpx45mag1 mag
        mpx45mag1._props.Cartridges = [
            {
                "_id": "5c5db6552e2216001026119f",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "5c5db6552e2216001026119d",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(mpx45mag1, {
			name: "SIG MPX45 14-Round 11.43x23mm (45ACP) magazine",
			shortName: "MPX-14",
			description: "SIG MPX45 14-Round magazine for 11.43x23mm (45ACP) SMG"
		});
		// mpx45mag2 mag
        mpx45mag2._props.Cartridges = [
            {
                "_id": "5894a05586f774094708ef76",
                "_max_count": 22,
                "_name": "cartridges",
                "_parent": "5894a05586f774094708ef75",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(mpx45mag2, {
			name: "SIG MPX45 22-Round 11.43x23mm (45ACP) magazine",
			shortName: "MPX-22",
			description: "SIG MPX45 22-Round magazine for 11.43x23mm (45ACP) SMG"
		});
		// mpx45mag3 mag
        mpx45mag3._props.Cartridges = [
            {
                "_id": "5c5db6652e221600113fba53",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5c5db6652e221600113fba51",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(mpx45mag3, {
			name: "SIG MPX45 30-Round 11.43x23mm (45ACP) magazine",
			shortName: "MPX-30",
			description: "SIG MPX45 30-Round magazine for 11.43x23mm (45ACP) SMG"
		});
		// mpx45mag4 mag
        mpx45mag4._props.Cartridges = [
            {
                "_id": "5c5db6742e2216000f1b2854",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5c5db6742e2216000f1b2852",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(mpx45mag4, {
			name: "SIG MPX45 40-Round 11.43x23mm (45ACP) magazine",
			shortName: "MPX-40",
			description: "SIG MPX45 40-Round magazine for 11.43x23mm (45ACP) SMG"
		});
		//mpx45 smg
        mpx45._props.BackgroundColor = "TracerGreen";
		mpx45._props.Chambers = [
            {
                "_id": "58948c8f86f77409493f726c",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "58948c8e86f77409493f7266",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		mpx45._props.ammoCaliber = "Caliber1143x23ACP";
		mpx45._props.defAmmo = "5e81f423763d9f754677bf2e";
		mpx45._props.defMagType = "5c5db6552e2216001026119d";
		setLocale(mpx45, {
			name: "SIG MPX45 11.43x23mm (45ACP) SMG",
			shortName: "MPX45",
			description: "Custom SIG MPX45 chambered in 11.43x23mm (45ACP) SMG"
		});
		// vector45dmag mag
        vector45dmag._props.Cartridges = [
            {
                "_id": "5fb651dc85f90547f674b6f5",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5fb651dc85f90547f674b6f4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(vector45dmag, {
			name: "Glock30 40-round 11.43x23mm (45ACP) drum Magazine",
			shortName: "G30-40",
			description: "A Glock30 40-round Drum Magazine for 11.43x23mm (45ACP)"
		});
		//vector45 smg
		vector45._props.BackgroundColor = "TracerGreen";
		vector45._props.Prefab = {
			"path": "assets/content/weapons/vector/weapon_tdi_kriss_vector_gen_2_9x19_container.bundle",
			"rcid": ""
        };
        vector45._props.Slots = [
			{
			  "_id": "5fb64bc92b1b027b1f50bcf4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5fb651b52b1b027b1f50bcff",
					  "5fb651dc85f90547f674b6f4",
					  "02f02fec0ec0045045000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5fb64bc92b1b027b1f50bcf6",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_front",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ba26b01d4351e0085325a51",
					  "5dfa3d950dee1b22f862eae0",
					  "5c17804b2e2216152006c02f",
					  "5fb6567747ce63734e3fa1dc",
					  "5bc09a30d4351e00367fb7c8",
					  "5c18b90d2e2216152142466b",
					  "5894a73486f77426d259076c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fb64bc92b1b027b1f50bcf7",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_rear",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ba26b17d4351e00367f9bdd",
					  "5dfa3d7ac41b2312ea33362a",
					  "5c1780312e221602b66cc189",
					  "5fb6564947ce63734e3fa1da",
					  "5bc09a18d4351e003562b68e",
					  "5c18b9192e2216398b5a8104",
					  "5894a81786f77427140b8347"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fb64bc92b1b027b1f50bcf8",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_scope",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57ac965c24597706be5f975c",
					  "57aca93d2459771f2c7e26db",
					  "544a3f024bdc2d1d388b4568",
					  "544a3a774bdc2d3a388b4567",
					  "5d2dc3e548f035404a1a4798",
					  "57adff4f24597737f373b6e6",
					  "5c0517910db83400232ffee5",
					  "591c4efa86f7741030027726",
					  "570fd79bd2720bc7458b4583",
					  "570fd6c2d2720bc6458b457f",
					  "558022b54bdc2dac148b458d",
					  "5c07dd120db834001c39092d",
					  "5c0a2cec0db834001b7ce47d",
					  "58491f3324597764bc48fa02",
					  "584924ec24597768f12ae244",
					  "5b30b0dc5acfc400153b7124",
					  "6165ac8c290d254f5e6b2f6c",
					  "60a23797a37c940de7062d02",
					  "5d2da1e948f035477b1ce2ba",
					  "5c0505e00db834001b735073",
					  "609a63b6e2ff132951242d09",
					  "584984812459776a704a82a6",
					  "59f9d81586f7744c7506ee62",
					  "570fd721d2720bc5458b4596",
					  "57ae0171245977343c27bfcf",
					  "5dfe6104585a0c3e995c7b82",
					  "5d1b5e94d7ad1a2b865a96b0",
					  "609bab8b455afd752b2e6138",
					  "58d39d3d86f77445bb794ae7",
					  "616554fe50224f204c1da2aa",
					  "5c7d55f52e221644f31bff6a",
					  "616584766ef05c2ce828ef57",
					  "5b3b6dc75acfc47a8773fb1e",
					  "615d8d878004cc50514c3233",
					  "577d128124597739d65d0e56",
					  "58d2664f86f7747fec5834f6",
					  "5c1cdd302e221602b3137250",
					  "61714b2467085e45ef140b2c",
					  "5b31163c5acfc400153b71cb",
					  "5a33b652c4a28232996e407c",
					  "5a33b2c9c4a282000c5a9511",
					  "59db7eed86f77461f8380365",
					  "5a1ead28fcdbcb001912fa9f",
					  "626bb8532c923541184624b4",
					  "63fc449f5bd61c6cf3784a88",
					  "6477772ea8a38bb2050ed4db",
					  "6478641c19d732620e045e17",
					  "64785e7c19d732620e045e15",
					  "65392f611406374f82152ba5",
					  "653931da5db71d30ab1d6296",
					  "655f13e0a246670fb0373245",
					  "67641a851b2899700609901a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fb64bc92b1b027b1f50bcf9",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical_000",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57fd23e32459772d0805bcf1",
					  "544909bb4bdc2d6f028b4577",
					  "5c06595c0db834001a66af6c",
					  "5a7b483fe899ef0016170d15",
					  "61605d88ffa6e502ac5e7eeb",
					  "5c5952732e2216398b5abda2",
					  "644a3df63b0b6f03e101e065"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fb64bc92b1b027b1f50bcfc",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fb6558ad6f0b2136f2d7eb7",
					  "5fb655b748c711690e3a8d5a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fb658d3c09e041e073f858c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fb65363d1409e5ca04b54f5",
					  "5fb653962b1b027b1f50bd03"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5fc3f280900b1d5091531e56",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fbb976df9986c4cff3fe5f2",
					  "5fbb978207e8a97d1f0902d3"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fce17bd1f152d4312622bcc",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_001",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fce0f9b55375d18a253eff2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fce17c9cd04c62af60d806c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_002",
			  "_parent": "5fb64bc92b1b027b1f50bcf2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fce0f9b55375d18a253eff2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ];
		vector45._props.defMagType = "5fb651b52b1b027b1f50bcff";
		//ump45mag1 mag
		ump45mag1._props.Prefab = {
			"path": "WeaponUMP9/ump9_magazine_20.bundle",
			"rcid": ""
        };
        ump45mag1._props.Cartridges = [
            {
                "_id": "5de8e8dafd6b4e6e2276dc34",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "5de8e8dafd6b4e6e2276dc32",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(ump45mag1, {
			name: "UMP45 14-round 11.43x23mm (45ACP)Magazine",
			shortName: "UMP45-14",
			description: "A UMP45 14-round Magazine for 11.43x23mm (45ACP)"
		});
		//ump45mag2 mag
        ump45mag2._props.Cartridges = [
            {
                "_id": "66875ecf64c1fb1896b2ddc1",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "064a8c271a037b0c6a1b86f5",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//ump45 smg
        ump45._props.BackgroundColor = "TracerGreen";
        ump45._props.Slots = [
			{
			  "_id": "5fc3e272f8b6a877a729eac7",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5fc3e466187fea44d52eda90",
					  "5de8e8dafd6b4e6e2276dc32",
					  "064a8c271a037b0c6a1b86f5"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5fc3e272f8b6a877a729eacb",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_scope",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57ac965c24597706be5f975c",
					  "57aca93d2459771f2c7e26db",
					  "544a3f024bdc2d1d388b4568",
					  "544a3a774bdc2d3a388b4567",
					  "5d2dc3e548f035404a1a4798",
					  "57adff4f24597737f373b6e6",
					  "5c0517910db83400232ffee5",
					  "591c4efa86f7741030027726",
					  "570fd79bd2720bc7458b4583",
					  "570fd6c2d2720bc6458b457f",
					  "558022b54bdc2dac148b458d",
					  "5c07dd120db834001c39092d",
					  "5c0a2cec0db834001b7ce47d",
					  "58491f3324597764bc48fa02",
					  "584924ec24597768f12ae244",
					  "5b30b0dc5acfc400153b7124",
					  "6165ac8c290d254f5e6b2f6c",
					  "60a23797a37c940de7062d02",
					  "5d2da1e948f035477b1ce2ba",
					  "5c0505e00db834001b735073",
					  "609a63b6e2ff132951242d09",
					  "584984812459776a704a82a6",
					  "59f9d81586f7744c7506ee62",
					  "570fd721d2720bc5458b4596",
					  "57ae0171245977343c27bfcf",
					  "5dfe6104585a0c3e995c7b82",
					  "5d1b5e94d7ad1a2b865a96b0",
					  "609bab8b455afd752b2e6138",
					  "58d39d3d86f77445bb794ae7",
					  "616554fe50224f204c1da2aa",
					  "5c7d55f52e221644f31bff6a",
					  "616584766ef05c2ce828ef57",
					  "5b3b6dc75acfc47a8773fb1e",
					  "615d8d878004cc50514c3233",
					  "577d128124597739d65d0e56",
					  "58d2664f86f7747fec5834f6",
					  "5c1cdd302e221602b3137250",
					  "61714b2467085e45ef140b2c",
					  "5b31163c5acfc400153b71cb",
					  "5a33b652c4a28232996e407c",
					  "5a33b2c9c4a282000c5a9511",
					  "59db7eed86f77461f8380365",
					  "5a1ead28fcdbcb001912fa9f",
					  "626bb8532c923541184624b4",
					  "63fc449f5bd61c6cf3784a88",
					  "6477772ea8a38bb2050ed4db",
					  "6478641c19d732620e045e17",
					  "64785e7c19d732620e045e15",
					  "65392f611406374f82152ba5",
					  "653931da5db71d30ab1d6296",
					  "655f13e0a246670fb0373245",
					  "67641a851b2899700609901a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3e272f8b6a877a729eacf",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fc3e4ee7283c4046c5814af"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3e8bbd6fa9c00c571bbcf",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fc3e4a27283c4046c5814ab",
					  "6130c3dffaa1272e43151c7d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5fc53bbb900b1d5091531e75",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fc53954f8b6a877a729eaeb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc53bc8900b1d5091531e76",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_001",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fc5396e900b1d5091531e72"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc53bd82770a0045c59c6f8",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_002",
			  "_parent": "5fc3e272f8b6a877a729eac5",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fc5396e900b1d5091531e72"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
		ump45._props.defMagType = "5fc3e272f8b6a877a729eac5";
		//uzi45mag1 mag
        uzi45mag1._props.Cartridges = [
            {
                "_id": "669927203c4fda6471005cbf",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "669927203c4fda6471005cbe",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(uzi45mag1, {
			name: "IWI Uzi-45 14-round 11.43x23mm (45ACP) Magazine",
			shortName: "IWI-14",
			description: "IWI Uzi-45 14-round Magazine for 11.43x23mm (45ACP)"
		})
		//uzi45mag2 mag
        uzi45mag2._props.Cartridges = [
            {
                "_id": "669927203c4fda6471005cbf",
                "_max_count": 24,
                "_name": "cartridges",
                "_parent": "669927203c4fda6471005cbe",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(uzi45mag2, {
			name: "IWI Uzi-45 24-round 11.43x23mm (45ACP) Magazine",
			shortName: "IWI-24",
			description: "IWI Uzi-45 24-round Magazine for 11.43x23mm (45ACP)"
		})
		//uzi45mag3 mag
        uzi45mag3._props.Cartridges = [
            {
                "_id": "66992725ae08c5c29e0c4f9b",
                "_max_count": 32,
                "_name": "cartridges",
                "_parent": "66992725ae08c5c29e0c4f9a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(uzi45mag3, {
			name: "IWI Uzi-45 32-round 11.43x23mm (45ACP) Magazine",
			shortName: "IWI-32",
			description: "IWI Uzi-45 32-round Magazine for 11.43x23mm (45ACP)"
		})
		//uzi45 smg
        uzi45._props.BackgroundColor = "TracerGreen";
        uzi45._props.Slots = [
			{
			  "_id": "66992b349950f5f4cd0602a0",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "66992713ae08c5c29e0c4f97",
					  "6699271b9950f5f4cd060299",
					  "669927203c4fda6471005cbe"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "66992b349950f5f4cd0602a1",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6698c89bfbc8142e60024b0e",
					  "6698c8ab29e062525d0ad8ab",
					  "6698c8b7710a4525fe0e9e55"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "66992b349950f5f4cd0602a2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6698c9ed36ba38d291017713",
					  "6699249f3c4fda6471005cba",
					  "669924a69950f5f4cd060295",
					  "6698c9e07356874dfe0a0b88",
					  "66992f4db9f31ddda10dd1c8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "66992b349950f5f4cd0602a5",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6698c90829e062525d0ad8ad"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "66992c29b9f31ddda10dd1c6",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_001",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "66992f7d9950f5f4cd0602a8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "6699318cf74fef4dfd0b04fa",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6698c8c736ba38d29101770b",
					  "66993149558c59581e03c028",
					  "6699313af74fef4dfd0b04f6"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "669946f8fdab16b9e0002f61",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "66992b349950f5f4cd06029f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "669946c157df3e2b4e0a0dc5"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ];
		uzi45._props.ammoCaliber = "Caliber1143x23ACP";
		uzi45._props.defAmmo = "5e81f423763d9f754677bf2e";
		uzi45._props.defMagType = "66992713ae08c5c29e0c4f97";
		setLocale(uzi45, {
			name: "IWI Uzi-45 11.43x23mm (45ACP) SMG",
			shortName: "Uzi-45",
			description: "Custom IWI Uzi-45 chambered in 11.43x23mm (45ACP) SMG"
		});
		// 10.2x22 .40 S&W/////////////////////////////////////////////////////////////////////////////////
		//scorpion40mah1 mag
        scorpion40mag1._props.Cartridges = [
            {
                "_id": "68865445eba4eb72d2a47d9b",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "6886543e0db4a816ef78a062",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(scorpion40mag1, {
			name: "CZ Scorpion40 EVO 16-round 10.2x22mm (40S&W) Magazine",
			shortName: "EVO-16",
			description: "CZ Scorpion40 EVO 16-round Magazine for 10.2x22mm (40S&W)"
		});
		//scorpion40mah2 mag
        scorpion40mag2._props.Cartridges = [
            {
                "_id": "6881c1007620e8367744ea4e",
                "_max_count": 26,
                "_name": "cartridges",
                "_parent": "6881c0fa3be04213015b7e34",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(scorpion40mag2, {
			name: "CZ Scorpion40 EVO 26-round 10.2x22mm (40S&W) Magazine",
			shortName: "EVO-26",
			description: "CZ Scorpion40 EVO 26-round Magazine for 10.2x22mm (40S&W)"
		});
		//scorpion40mah3 mag
        scorpion40mag3._props.Cartridges = [
            {
                "_id": "687c432ed6a51c8df19e4833",
                "_max_count": 34,
                "_name": "cartridges",
                "_parent": "687c430e91f5db8685fbbae6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(scorpion40mag3, {
			name: "CZ Scorpion40 EVO 34-round 10.2x22mm (40S&W) Magazine",
			shortName: "EVO-34",
			description: "CZ Scorpion40 EVO 34-round Magazine for 10.2x22mm (40S&W)"
		});
		//scorpion40mah4 mag
        scorpion40mag4._props.Cartridges = [
            {
                "_id": "5a351711c4a282000b1521a5",
                "_max_count": 42,
                "_name": "cartridges",
                "_parent": "5a351711c4a282000b1521a4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(scorpion40mag4, {
			name: "CZ Scorpion40 EVO 42-round 10.2x22mm (40S&W) Magazine",
			shortName: "EVO-42",
			description: "CZ Scorpion40 EVO 42-round Magazine for 10.2x22mm (40S&W)"
		});
		//scorpion40 smg
        scorpion40._props.BackgroundColor = "TracerYellow";
		scorpion40._props.Chambers = [
            {
                "_id": "5fc3f2d5900b1d5091531e61",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5fc3f2d5900b1d5091531e57",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		scorpion40._props.Slots = [
			{
				"_id": "687afe246367a6ce81936801",
				"_mergeSlotWithChildren": false,
				"_name": "mod_magazine",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"6886543e0db4a816ef78a062",
								"6881c0fa3be04213015b7e34",
								"687c430e91f5db8685fbbae6",
								"6888e4dd5a5e2e5dd16409f9"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "687b02ab00d4421045c7306c",
				"_mergeSlotWithChildren": false,
				"_name": "mod_handguard",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"687fb46ac2f7551f2ce2e4b1",
								"687b02e550e15d9a28c5681e",
								"6881c17e9ece0d7057d4347a",
								"6881c18aaa553ed3873788da",
								"68827b0e8586d3f82920066a",
								"6884454536540bf509854155",
								"688444f512ee012a2d264c9f",
								"688445a5a3ee7a07104c6047"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": true
			},
			{
				"_id": "687afe278bd6031904683b05",
				"_mergeSlotWithChildren": false,
				"_name": "mod_stock",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"687aff780a062c4f04628738",
								"687b12fbb0bffe0925ad34b2",
								"687c44030594b2dc3318bfca",
								"687c449bb184bc8da37d45d2",
								"6881bc42bd69c9741111f5b7",
								"6881bc5b5211d1361dea6586",
								"6882840d22fda64f12632532"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "687afe2abfc17b4976e23d72",
				"_mergeSlotWithChildren": false,
				"_name": "mod_barrel",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"Filter": [
								"6881bd52cc6ccf1b747db2ce",
								"687fb6c8734e9a8e27d6b054",
								"687afeb41db9f3580324752a",
								"6881bc7a6b3db974a22e848d",
								"688445ff01082f16b3c42d50"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "687afe2dd5d81bc9e66d383b",
				"_mergeSlotWithChildren": false,
				"_name": "mod_pistol_grip",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"Filter": [
								"687b001103b1d64f98f261e7",
								"687c43775884a8f022f3ce2e",
								"687c437b2c398db525b8d0e8"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "687afe404ce7ab43c62e6ba1",
				"_mergeSlotWithChildren": false,
				"_name": "mod_scope",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"Filter": [
								"57ac965c24597706be5f975c",
								"57aca93d2459771f2c7e26db",
								"544a3f024bdc2d1d388b4568",
								"544a3a774bdc2d3a388b4567",
								"5d2dc3e548f035404a1a4798",
								"57adff4f24597737f373b6e6",
								"5c0517910db83400232ffee5",
								"591c4efa86f7741030027726",
								"570fd79bd2720bc7458b4583",
								"570fd6c2d2720bc6458b457f",
								"558022b54bdc2dac148b458d",
								"5c07dd120db834001c39092d",
								"5c0a2cec0db834001b7ce47d",
								"58491f3324597764bc48fa02",
								"584924ec24597768f12ae244",
								"5b30b0dc5acfc400153b7124",
								"6165ac8c290d254f5e6b2f6c",
								"60a23797a37c940de7062d02",
								"5d2da1e948f035477b1ce2ba",
								"5c0505e00db834001b735073",
								"609a63b6e2ff132951242d09",
								"584984812459776a704a82a6",
								"59f9d81586f7744c7506ee62",
								"570fd721d2720bc5458b4596",
								"57ae0171245977343c27bfcf",
								"5dfe6104585a0c3e995c7b82",
								"544a3d0a4bdc2d1b388b4567",
								"5d1b5e94d7ad1a2b865a96b0",
								"609bab8b455afd752b2e6138",
								"58d39d3d86f77445bb794ae7",
								"616554fe50224f204c1da2aa",
								"5c7d55f52e221644f31bff6a",
								"616584766ef05c2ce828ef57",
								"5b3b6dc75acfc47a8773fb1e",
								"615d8d878004cc50514c3233",
								"5b2389515acfc4771e1be0c0",
								"577d128124597739d65d0e56",
								"618b9643526131765025ab35",
								"618bab21526131765025ab3f",
								"5c86592b2e2216000e69e77c",
								"5a37ca54c4a282000d72296a",
								"5d0a29fed7ad1a002769ad08",
								"5c064c400db834001d23f468",
								"58d2664f86f7747fec5834f6",
								"57c69dd424597774c03b7bbc",
								"5b3b99265acfc4704b4a1afb",
								"5aa66a9be5b5b0214e506e89",
								"5aa66c72e5b5b00016327c93",
								"5c1cdd302e221602b3137250",
								"61714b2467085e45ef140b2c",
								"6171407e50224f204c1da3c5",
								"61713cc4d8e3106d9806c109",
								"5b31163c5acfc400153b71cb",
								"5a33b652c4a28232996e407c",
								"5a33b2c9c4a282000c5a9511",
								"59db7eed86f77461f8380365",
								"5a1ead28fcdbcb001912fa9f",
								"5dff77c759400025ea5150cf",
								"626bb8532c923541184624b4",
								"62811f461d5df4475f46a332",
								"63fc449f5bd61c6cf3784a88",
								"6477772ea8a38bb2050ed4db",
								"6478641c19d732620e045e17",
								"64785e7c19d732620e045e15",
								"65392f611406374f82152ba5",
								"653931da5db71d30ab1d6296",
								"655f13e0a246670fb0373245",
								"6567e751a715f85433025998",
								"6761759e7ee06333f108bf86",
								"67641a851b2899700609901a",
								"03f6c86c56945862820e1006",
								"682be7bf16812803987c3715",
								"2322ee962f6c77a1284abc1e",
								"5ae3d18efa17cbd51e898ced"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": false
			},
			{
				"_id": "687afe51e1ba66f52ace1db9",
				"_mergeSlotWithChildren": false,
				"_name": "mod_sight_rear",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"Filter": [
								"5ba26b17d4351e00367f9bdd",
								"5dfa3d7ac41b2312ea33362a",
								"5c1780312e221602b66cc189",
								"5fb6564947ce63734e3fa1da",
								"5bc09a18d4351e003562b68e",
								"5c18b9192e2216398b5a8104",
								"5fc0fa957283c4046c58147e",
								"5894a81786f77427140b8347",
								"66ba297b859e57cf91e38a5d",
								"66ba29d44744d98a4df0073b",
								"664a5ff61c4610dc01e84917",
								"687fb5224b7bf5a5702898ee"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": false
			},
			{
				"_id": "687b006bba1525d124198dec",
				"_mergeSlotWithChildren": false,
				"_name": "mod_charge",
				"_parent": "687afda52dc9fd6c0e14c602",
				"_props": {
					"filters": [
						{
							"Filter": [
								"687b00468b4fafd5ebb3a763",
								"6881bbc20fda45bcc61e32f7",
								"6881bc0e9bbdcb7cd92236e0",
								"6881bc2d07381a49162f8194"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			}
		];
		scorpion40._props.ammoCaliber = "Caliber102x22";
		scorpion40._props.defAmmo = "6851ab968c52422fbf785f59";
		scorpion40._props.defMagType = "6886543e0db4a816ef78a062";
		setLocale(scorpion40, {
			name: "CZ Scorpion40 EVO 10.2x22mm (40S&W) SMG",
			shortName: "Scorpion40",
			description: "CZ Scorpion40 EVO SMG chambered in 10.2x22mm (40S&W)"
		});
		//vector40mag mag
        vector40mag._props.Cartridges = [
            {
                "_id": "67b103f9ca695deea1292039",
                "_max_count": 42,
                "_name": "cartridges",
                "_parent": "67b103c4de263ed687dc57df",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//vector40 smg
        vector40._props.BackgroundColor = "TracerYellow";
		vector40._props.Prefab = {
			"path": "assets/content/weapons/vector/weapon_tdi_kriss_vector_gen_2_1143x23_container.bundle",
			"rcid": ""
        };
		vector40._props.Chambers = [
            {
                "_id": "5fc3f2d5900b1d5091531e61",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5fc3f2d5900b1d5091531e57",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		vector40._props.Slots = [
			{
			  "_id": "5fc3f2d5900b1d5091531e59",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "6851b17ddcbd0df4a2b4c65f",
					  "68578ef2a309a2ba960103d9",
					  "9a5e3fa7c8205cf253799070"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e5a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_front",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ba26b01d4351e0085325a51",
					  "5dfa3d950dee1b22f862eae0",
					  "5c17804b2e2216152006c02f",
					  "5fb6567747ce63734e3fa1dc",
					  "5bc09a30d4351e00367fb7c8",
					  "5c18b90d2e2216152142466b",
					  "5894a73486f77426d259076c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e5b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_rear",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ba26b17d4351e00367f9bdd",
					  "5dfa3d7ac41b2312ea33362a",
					  "5c1780312e221602b66cc189",
					  "5fb6564947ce63734e3fa1da",
					  "5bc09a18d4351e003562b68e",
					  "5c18b9192e2216398b5a8104",
					  "5894a81786f77427140b8347"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e5c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_scope",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57ac965c24597706be5f975c",
					  "57aca93d2459771f2c7e26db",
					  "544a3f024bdc2d1d388b4568",
					  "544a3a774bdc2d3a388b4567",
					  "5d2dc3e548f035404a1a4798",
					  "57adff4f24597737f373b6e6",
					  "5c0517910db83400232ffee5",
					  "591c4efa86f7741030027726",
					  "570fd79bd2720bc7458b4583",
					  "570fd6c2d2720bc6458b457f",
					  "558022b54bdc2dac148b458d",
					  "5c07dd120db834001c39092d",
					  "5c0a2cec0db834001b7ce47d",
					  "58491f3324597764bc48fa02",
					  "584924ec24597768f12ae244",
					  "5b30b0dc5acfc400153b7124",
					  "6165ac8c290d254f5e6b2f6c",
					  "60a23797a37c940de7062d02",
					  "5d2da1e948f035477b1ce2ba",
					  "5c0505e00db834001b735073",
					  "609a63b6e2ff132951242d09",
					  "584984812459776a704a82a6",
					  "59f9d81586f7744c7506ee62",
					  "570fd721d2720bc5458b4596",
					  "57ae0171245977343c27bfcf",
					  "5dfe6104585a0c3e995c7b82",
					  "5d1b5e94d7ad1a2b865a96b0",
					  "609bab8b455afd752b2e6138",
					  "58d39d3d86f77445bb794ae7",
					  "616554fe50224f204c1da2aa",
					  "5c7d55f52e221644f31bff6a",
					  "616584766ef05c2ce828ef57",
					  "5b3b6dc75acfc47a8773fb1e",
					  "615d8d878004cc50514c3233",
					  "577d128124597739d65d0e56",
					  "58d2664f86f7747fec5834f6",
					  "5c1cdd302e221602b3137250",
					  "61714b2467085e45ef140b2c",
					  "5b31163c5acfc400153b71cb",
					  "5a33b652c4a28232996e407c",
					  "5a33b2c9c4a282000c5a9511",
					  "59db7eed86f77461f8380365",
					  "5a1ead28fcdbcb001912fa9f",
					  "626bb8532c923541184624b4",
					  "63fc449f5bd61c6cf3784a88",
					  "6477772ea8a38bb2050ed4db",
					  "6478641c19d732620e045e17",
					  "64785e7c19d732620e045e15",
					  "65392f611406374f82152ba5",
					  "653931da5db71d30ab1d6296",
					  "655f13e0a246670fb0373245",
					  "67641a851b2899700609901a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e5d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical_000",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57fd23e32459772d0805bcf1",
					  "544909bb4bdc2d6f028b4577",
					  "5c06595c0db834001a66af6c",
					  "5a7b483fe899ef0016170d15",
					  "61605d88ffa6e502ac5e7eeb",
					  "5c5952732e2216398b5abda2",
					  "644a3df63b0b6f03e101e065"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e5e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fb6558ad6f0b2136f2d7eb7",
					  "5fb655b748c711690e3a8d5a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e5f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fbbc366ca32ed67276c1557",
					  "5fbbc383d5cb881a7363194a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5fc3f2d5900b1d5091531e60",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fbb976df9986c4cff3fe5f2",
					  "5fbb978207e8a97d1f0902d3"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fce176b1f152d4312622bcb",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_001",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fce0f9b55375d18a253eff2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5fce1777480a9832e737d8a4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_002",
			  "_parent": "5fc3f2d5900b1d5091531e57",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5fce0f9b55375d18a253eff2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ];
		vector40._props.ammoCaliber = "Caliber102x22";
		vector40._props.defAmmo = "6851ab968c52422fbf785f59";
		vector40._props.defMagType = "6851b17ddcbd0df4a2b4c65f";
		setLocale(vector40, {
			name: "TDI KRISS Vector40 10.2x22mm (40S&W) SMG",
			shortName: "Vector .40S&W",
			description: "TDI KRISS vector40 SMG chambered in 10.2x22mm (40S&W)"
		});
		//ump40mag1 mag
        ump40mag1._props.Cartridges = [
            {
                "_id": "67b103f9ca695deea1292039",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "67b103c4de263ed687dc57df",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(ump40mag1, {
			name: "UMP40 16-round 10.2x22mm (40S&W) Magazine",
			shortName: "UMP40-16",
			description: "A UMP40 16-round Magazine for 10.2x22mm (40S&W)"
		});
		//ump40mag2 mag
        ump40mag2._props.Cartridges = [
            {
                "_id": "67b0619aa5a809d14f7c241b",
                "_max_count": 26,
                "_name": "cartridges",
                "_parent": "67b05e48729b9634d308785b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(ump40mag1, {
			name: "UMP40 26-round 10.2x22mm (40S&W) Magazine",
			shortName: "UMP40-26",
			description: "A UMP40 26-round Magazine for 10.2x22mm (40S&W)"
		});
		//ump40mag3 mag
        ump40mag3._props.Cartridges = [
            {
                "_id": "67b103ef179ac8d51f59ef8d",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "67b103d5de03be3c18660473",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(ump40mag1, {
			name: "UMP40 40-round 10.2x22mm (40S&W) Magazine",
			shortName: "UMP40-40",
			description: "A UMP40 40-round Magazine for 10.2x22mm (40S&W)"
		});
		//ump40 smg
        ump40._props.BackgroundColor = "TracerYellow";
		ump40._props.Chambers = [
            {
                "_id": "67b06173125c31cf4bc04835",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "67b05e25d83f07b7b587c0b5",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		ump40._props.ammoCaliber = "Caliber102x22";
		ump40._props.defAmmo = "6851ab968c52422fbf785f59";
		ump40._props.defMagType = "67b103c4de263ed687dc57df";
		setLocale(ump40, {
			name: "HK UMP40 10.2x22mm (40S&W) SMG",
			shortName: "UMP40",
			description: "HK UMP40 SMG chambered in 10.2x22mm (40S&W)"
		});
		//uzi40mag1 mag
		uzi40mag1._props.Height = 1
        uzi40mag1._props.Cartridges = [
            {
                "_id": "669927203c4fda6471005cbf",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "669927203c4fda6471005cbe",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(uzi40mag1, {
			name: "Uzi-40 16-round 10.2x22mm (40S&W) Magazine",
			shortName: "MP-U16",
			description: "An Uzi-40 16-round Magazine for 10.2x22mm (40S&W)"
		});
		//uzi40mag2 mag
        uzi40mag2._props.Cartridges = [
            {
                "_id": "669927203c4fda6471005cbf",
                "_max_count": 26,
                "_name": "cartridges",
                "_parent": "669927203c4fda6471005cbe",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(uzi40mag2, {
			name: "Uzi-40 26-round 10.2x22mm (40S&W) Magazine",
			shortName: "MP-U26",
			description: "An Uzi-40 26-round Magazine for 10.2x22mm (40S&W)"
		});
		//uzi40mag3 mag
        uzi40mag3._props.Cartridges = [
            {
                "_id": "66992725ae08c5c29e0c4f9b",
                "_max_count": 36,
                "_name": "cartridges",
                "_parent": "66992725ae08c5c29e0c4f9a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(uzi40mag3, {
			name: "Uzi-40 36-round 10.2x22mm (40S&W) Magazine",
			shortName: "MP-U36",
			description: "An Uzi-40 36-round Magazine for 10.2x22mm (40S&W)"
		});
		//uzi40 smg
        uzi40._props.BackgroundColor = "TracerYellow";
        uzi40._props.Slots = [
			{
				"_id": "6830c2d85d8ea759b6b7f42b",
				"_mergeSlotWithChildren": false,
				"_name": "mod_magazine",
				"_parent": "6761b213607f9a6f79017cd8",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"6761b213607f9a6f79017cdc",
								"6761b213607f9a6f79017cdb",
								"6830ce1ecee1ea420a42506a"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "6830c3013afb18b5d5aae5e9",
				"_mergeSlotWithChildren": false,
				"_name": "mod_stock_000",
				"_parent": "6761b213607f9a6f79017cd8",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"6830ce7c5c89e078a29ac193"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "6830c32238a9c6083cbc7191",
				"_mergeSlotWithChildren": false,
				"_name": "mod_barrel",
				"_parent": "6761b213607f9a6f79017cd8",
				"_props": {
					"filters": [
						{
							"Filter": [
								"6761b213607f9a6f79017cd9",
								"6761b213607f9a6f79017cda",
								"6830f15212b2c07a8f31a42a"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			}
		];
		uzi40._props.ammoCaliber = "Caliber102x22";
		uzi40._props.defAmmo = "6851ab968c52422fbf785f59";
		uzi40._props.defMagType = "6761b213607f9a6f79017cdb";
		setLocale(uzi40, {
			name: "Minebea-MP Uzi-40 10.2x22mm (40S&W) SMG",
			shortName: "Uzi-40",
			description: "Custom Minebea-PM Uzi-40 chambered in 10.2x22mm (40S&W) SMG"
		});
		// 9X19 PR/////////////////////////////////////////////////////////////////////////////////
		//iso19mag mag
		iso19mag._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5a718f958dc32e00094b97e8",
			  "_max_count": 50,
			  "_name": "cartridges",
			  "_parent": "599860ac86f77436b225ed1a",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5efb0da7a29a85116f6ea05f",
						"5c3df7d588a4501f290594e5",
						"58864a4f2459770fcc257101",
						"56d59d3ad2720bdb418b4577",
						"5c925fa22e221601da359b7b",
						"5a3c16fe86f77452b62de32a",
						"5efb0e16aeb21837e749c7ff",
						"5c0d56a986f774449d5de529",
						"64b7bbb74b75259c590fa897"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 20,
		  "ConflictingItems": [],
		  "Description": "mag_glock_sgmt_glock_drum_50_9x19_50",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -19,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": -10,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.208,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_glock_sgmt_glock_drum_50_9x19_50",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_glock_sgmt_glock_drum_50_9x19_50.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Superrare",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_glock_sgmt_glock_drum_50_9x19_50",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.6,
		  "Width": 1,
		  "magAnimationIndex": 3
		};
		//iso19 smg
        iso19._props.BackgroundColor = "blue";
		iso19._props.Prefab = {
			"path": "assets/content/weapons/stm9/weapon_stmarms_stm_9_9x19_container.bundle",
			"rcid": ""
        };
        iso19._props.Chambers = [
            {
                "_id": "60339954d62c9b14ed777c0d",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "60339954d62c9b14ed777c06",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        iso19._props.Slots = [
			{
			  "_id": "60339954d62c9b14ed777c08",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "020020F153F1530000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5c0e2ff6d174af02a1659d4a",
					  "5a33e75ac4a2826c6e06d759",
					  "55d4b9964bdc2d1d4e8b456e",
					  "571659bb2459771fb2755a12",
					  "602e71bd53a60014f9705bfa",
					  "6113c3586c780c1e710c90bc",
					  "6113cc78d3a39d50044c065a",
					  "6113cce3d92c473c770200c7",
					  "5cc9bcaed7f00c011c04e179",
					  "5bb20e18d4351e00320205d5",
					  "5bb20e0ed4351e3bac1212dc",
					  "6193dcd0f8ee7e52e4210a28",
					  "5d025cc1d7ad1a53845279ef",
					  "5c6d7b3d2e221600114c9b7d",
					  "57c55efc2459772d2c6271e7",
					  "57af48872459771f0b2ebf11",
					  "57c55f092459772d291a8463",
					  "57c55f112459772d28133310",
					  "57c55f172459772d27602381",
					  "5a339805c4a2826c6e06d73d",
					  "55802f5d4bdc2dac148b458f",
					  "5d15cf3bd7ad1a67e71518b2",
					  "59db3a1d86f77429e05b4e92",
					  "5fbcbd6c187fea44d52eda14",
					  "59db3acc86f7742a2c4ab912",
					  "59db3b0886f77429d72fb895",
					  "615d8faecabb9b7ad90f4d5d",
					  "5b07db875acfc40dc528a5f6",
					  "63f5feead259b42f0b4d6d0f",
					  "652911675ae2ae97b80fdf3c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c09",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "020020F153F1530000000000",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
						"5a718da68dc32e000d46d264",
						"5a7ad2e851dfba0016153692",
						"599860ac86f77436b225ed1a"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "60339954d62c9b14ed777c0a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "020020F153F1530000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "602e63fb6335467b0c5ac94d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c0b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock_001",
			  "_parent": "020020F153F1530000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a33ca0fc4a282000d72292f",
					  "5c0faeddd174af02a962601f",
					  "5649be884bdc2d79388b4577",
					  "5d120a10d7ad1a4e1026ba85",
					  "5b0800175acfc400153aebd4",
					  "5947e98b86f774778f1448bc",
					  "5947eab886f77475961d96c5",
					  "602e3f1254072b51b239f713",
					  "5c793fb92e221644f31bfb64",
					  "5c793fc42e221600114ca25d",
					  "591aef7986f774139d495f03",
					  "591af10186f774139d495f0e",
					  "627254cc9c563e6e442c398f",
					  "638de3603a1a4031d8260b8c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c0c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "020020F153F1530000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5c0faf68d174af02a96260b8",
					  "56ea7165d2720b6e518b4583",
					  "55d44fd14bdc2d962f8b456e",
					  "5ea16d4d5aad6446a939753d",
					  "5bb20dbcd4351e44f824c04e",
					  "6033749e88382f4fab3fd2c5",
					  "5b2240bf5acfc40dc528af69",
					  "5d44334ba4b9362b346d1948",
					  "5f633ff5c444ce7e3c30a006",
					  "651bf5617b3b552ef6712cb7"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "6033d3b2af437007501f2b03",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical_000",
			  "_parent": "020020F153F1530000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "602f85fd9b513876d4338d9c",
					  "60338ff388382f4fab3fd2c8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
		iso19._props.ammoCaliber = "Caliber9x19PARA";
		iso19._props.defAmmo = "5c3df7d588a4501f290594e5";
		iso19._props.defMagType = "5a718da68dc32e000d46d264";
		setLocale(iso19, {
			name: "Soyuz-TM STM-9 Gen.2 9x19 SMG",
			shortName: "STM-9",
			description: "Soyuz-TM STM-9 Gen.2 9x19 SMG Modded to be fullAuto"
		});
		//mp19 smg
        mp19._props.BackgroundColor = "blue";
        mp19._props.Slots = [
			{
			  "_id": "5e00903ae9dc277128008b89",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5e00903ae9dc277128008b87",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5de8ea8ffd6b4e6e2276dc35",
					  "5de8eaadbbaf010b10528a6d",
					  "5de8eac42a78646d96665d91",
					  "02f02faab9aab90000000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5e00903ae9dc277128008b8a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "5e00903ae9dc277128008b87",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de8f237bbaf010b10528a70"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5e00903ae9dc277128008b8b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5e00903ae9dc277128008b87",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de910da8b6c4240ba2651b5"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5e00903ae9dc277128008b8d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5e00903ae9dc277128008b87",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de8e67c4a9f347bc92edbd7",
					  "5e0090f7e9dc277128008b93"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e00903ae9dc277128008b8e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "5e00903ae9dc277128008b87",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de922d4b11454561e39239f"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e00907ee9dc277128008b90",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "5e00903ae9dc277128008b87",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de8fbf2b74cd90030650c79"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
		//uzi9mag1 mag
        uzi9mag1._props.Cartridges = [
            {
                "_id": "668031ffe3e7eb26e8004cde",
                "_max_count": 25,
                "_name": "cartridges",
                "_parent": "668031ffe3e7eb26e8004cdd",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//uzi9mag2 mag
        uzi9mag2._props.Cartridges = [
            {
                "_id": "66866f4ec3d473265104f382",
                "_max_count": 32,
                "_name": "cartridges",
                "_parent": "66866f4ec3d473265104f381",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//uzi9mag3 mag
        uzi9mag3._props.Cartridges = [
            {
                "_id": "66866f622a2296a8d909963a",
                "_max_count": 42,
                "_name": "cartridges",
                "_parent": "66866f622a2296a8d9099639",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//uzi9mag4 mag
        uzi9mag4._props.Cartridges = [
            {
                "_id": "676176a162e0497044079f48",
                "_max_count": 60,
                "_name": "cartridges",
                "_parent": "676176a162e0497044079f46",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//uzi19 smg
        uzi19._props.BackgroundColor = "blue";
		uzi19._props.Width = 1;
        uzi19._props.Slots = [
			{
			  "_id": "668e71a8dadf42204c032ce2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "668e71a8dadf42204c032ce1",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "668031ffe3e7eb26e8004cdd",
					  "66866f4ec3d473265104f381",
					  "66866f622a2296a8d9099639",
					  "676176a162e0497044079f46"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "668e71a8dadf42204c032ce3",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle_000",
			  "_parent": "668e71a8dadf42204c032ce1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "668670e3fb75ee4a5e02eb16"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "668e71a8dadf42204c032ce4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "668e71a8dadf42204c032ce1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "668032ba74b8f2050c0b917d",
					  "668672b8c99550c6fd0f0b29",
					  "66867310f3734a938b077f79",
					  "66881008f23233ee9a0742e7",
					  "669cf78806768ff39504fc1c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "668e71a8dadf42204c032ce5",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "668e71a8dadf42204c032ce1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6680326874b8f2050c0b9178"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "668e71a8dadf42204c032ce7",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "668e71a8dadf42204c032ce1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6686700a2b934a68630a7fe6",
					  "66867023c3d473265104f384",
					  "668670432b934a68630a7fe8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "668e72351f673d509001b996",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "668e71a8dadf42204c032ce1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "668ea3f68117e4968b0cff4a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
		//mp5mag1 mag
        mp5mag1._props.Cartridges = [
            {
                "_id": "5d2f213448f0355009199286",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5d2f213448f0355009199284",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp5mag2 mag
        mp5mag2._props.Cartridges = [
            {
                "_id": "5926c3b286f774640d189b6c",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5926c3b286f774640d189b6b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp5mag3 mag
        mp5mag3._props.Cartridges = [
            {
                "_id": "66875e5021a858c9244b1969",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "ca525c0ecc13667bd1ef357c",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp5mag4 mag
        mp5mag4._props.Cartridges = [
            {
                "_id": "5a351711c4a282000b1521a5",
                "_max_count": 50,
                "_name": "cartridges",
                "_parent": "5a351711c4a282000b1521a4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp5 smg
        mp5._props.BackgroundColor = "blue";
        mp5._props.Slots = [
			{
			  "_id": "5926bb2186f7744b1c6c6e62",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5926bb2186f7744b1c6c6e60",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5d2f213448f0355009199284",
					  "5926c3b286f774640d189b6b",
					  "ca525c0ecc13667bd1ef357c",
					  "5a351711c4a282000b1521a4"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5926bb2186f7744b1c6c6e63",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5926bb2186f7744b1c6c6e60",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5d2f261548f03576f500e7b7",
					  "5926f2e086f7745aae644231",
					  "5926c0df86f77462f647f764"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5926bb2186f7744b1c6c6e65",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "5926bb2186f7744b1c6c6e60",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5d2f2d5748f03572ec0c0139",
					  "5926c32286f774616e42de99"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		mp5._props.Prefab = {
			"path": "assets/content/weapons/mp5/weapon_hk_mp5_kurtz_9x19_container.bundle",
			"rcid": ""
		};
		mp5._props.defMagType = "5d2f213448f0355009199284";
		//kedr smg
        kedr._props.BackgroundColor = "blue";
        kedr._props.Chambers = [
            {
                "_id": "57d14daa245977143472e95c",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "57d14d2524597714373db789",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        kedr._props.Slots = [
			{
			  "_id": "57d1536524597714020ae83b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "57d14d2524597714373db789",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57d152ec245977144076ccdf"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "57d1538b245977143b65a8cf",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "57d14d2524597714373db789",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "57d14e1724597714010c3f4b",
					  "57d1519e24597714373db79d",
					  "a483029913455f81127fd070"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "57ee5bb22459771c7b046669",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "57d14d2524597714373db789",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57ee59b42459771c7b045da5"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ];
		kedr._props.ammoCaliber = "Caliber9x19PARA";
		kedr._props.defAmmo = "5c3df7d588a4501f290594e5";
		kedr._props.defMagType = "5d2f213448f0355009199284";
		setLocale(kedr, {
			name: "Kedr-19 MOD Luger 9x19mm SMG",
			shortName: "Kedr-19",
			description: "An Kedr-19 MOD Luger, Customized to chamber 9x19mm"
		});
		// 9X18 MK/////////////////////////////////////////////////////////////////////////////////
		//iso18mag mag
        iso18mag._props.Cartridges = [
            {
                "_id": "676176a162e0497044079f48",
                "_max_count": 60,
                "_name": "cartridges",
                "_parent": "0672adb8be2d7d5a552ab4f2",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//iso18 smg
        iso18._props.BackgroundColor = "default";
        iso18._props.Chambers = [
            {
                "_id": "60339954d62c9b14ed777c0d",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "60339954d62c9b14ed777c06",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        iso18._props.Slots = [
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "043043F150F1504300000000",
					  "043043F151F1514300000000",
					  "043A43F150F15A4300000000",
					  "043B43F150F15B4300000000",
					  "043C43F150F15C4300000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "63076701a987397c0816d21b",
					  "630767c37d50ff5e8a1ea71a",
					  "0672adb8be2d7d5a552ab4f2"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "042042F150F1500000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock_000",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "047047F150F1500000000000",
					  "047A47F151F151A470000000",
					  "047B47F151F151B470000000",
					  "047C47F151F151C470000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		iso18._props.ammoCaliber = "Caliber9x18PM";
		iso18._props.defAmmo = "57371eb62459776125652ac1";
		iso18._props.defMagType = "5a718b548dc32e000d46d262";
		setLocale(iso18, {
			name: "ISO-18 MOD Tokarev 9x18mm SMG",
			shortName: "ISO-18",
			description: "An ISO-18 MOD Makarov, Customized to chamber 9x18mm"
		});
		//mp18 smg
        mp18._props.BackgroundColor = "default";
        mp18._props.Chambers = [
            {
                "_id": "5de7bd7bfd6b4e6e2276dc30",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5de7bd7bfd6b4e6e2276dc25",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        mp18._props.Slots = [
			{
			  "_id": "5de7bd7bfd6b4e6e2276dc27",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5de7bd7bfd6b4e6e2276dc25",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5de8ea8ffd6b4e6e2276dc35",
					  "5de8eaadbbaf010b10528a6d",
					  "5de8eac42a78646d96665d91",
					  "02f02faab9aab90000000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5de7bd7bfd6b4e6e2276dc28",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "5de7bd7bfd6b4e6e2276dc25",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de8f237bbaf010b10528a70"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5de7bd7bfd6b4e6e2276dc2f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5de7bd7bfd6b4e6e2276dc25",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de910da8b6c4240ba2651b5"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5de919a3883dde2175416467",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_foregrip",
			  "_parent": "5de7bd7bfd6b4e6e2276dc25",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de8fbad2fbe23140d3ee9c4"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5de919b4f76fdc1ce94a5a4e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5de7bd7bfd6b4e6e2276dc25",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de8e67c4a9f347bc92edbd7",
					  "5e0090f7e9dc277128008b93"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5de92277b74cd90030650c7f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "5de7bd7bfd6b4e6e2276dc25",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5de922d4b11454561e39239f"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ];
		mp18._props.ammoCaliber = "Caliber9x18PM";
		mp18._props.defAmmo = "57371eb62459776125652ac1";
		mp18._props.defMagType = "5de8ea8ffd6b4e6e2276dc35";
		setLocale(mp18, {
			name: "MP-18 MOD Makarov 9x18mm SMG",
			shortName: "MP-18",
			description: "MP-18 MOD Makarov, Customized to chamber for 9x18mm"
		});
		//mp9mag1 mag
        mp9mag1._props.Cartridges = [
            {
                "_id": "5de8ea8ffd6b4e6e2276dc37",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5de8ea8ffd6b4e6e2276dc35",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp9mag2 mag
        mp9mag2._props.Cartridges = [
            {
                "_id": "5de8eaadbbaf010b10528a6f",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5de8eaadbbaf010b10528a6d",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp9mag3 mag
        mp9mag3._props.Cartridges = [
            {
                "_id": "5de8eac42a78646d96665d93",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5de8eac42a78646d96665d91",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp9mag4 mag
        mp9mag4._props.Cartridges = [
            {
                "_id": "5de8eac42a78646d96665d92",
                "_max_count": 50,
                "_name": "cartridges",
                "_parent": "5de8eac42a78646d96665d91",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//uzi18 smg
        uzi18._props.BackgroundColor = "default";
        uzi18._props.Chambers = [
            {
                "_id": "6680304edadb7aa61d00cef7",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "6680304edadb7aa61d00cef0",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        uzi18._props.Slots = [
			{
			  "_id": "6680304edadb7aa61d00cef1",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "6680304edadb7aa61d00cef0",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "668031ffe3e7eb26e8004cdd",
					  "66866f4ec3d473265104f381",
					  "66866f622a2296a8d9099639",
					  "676176a162e0497044079f46"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "6680304edadb7aa61d00cef2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle_000",
			  "_parent": "6680304edadb7aa61d00cef0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "668670e3fb75ee4a5e02eb16"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "6680304edadb7aa61d00cef3",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "6680304edadb7aa61d00cef0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "668032ba74b8f2050c0b917d",
					  "668672b8c99550c6fd0f0b29",
					  "66867310f3734a938b077f79",
					  "66881008f23233ee9a0742e7",
					  "669cf78806768ff39504fc1c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "6680304edadb7aa61d00cef4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "6680304edadb7aa61d00cef0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6680326874b8f2050c0b9178"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "66803142e3e7eb26e8004cd5",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_foregrip",
			  "_parent": "6680304edadb7aa61d00cef0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "668031bde3e7eb26e8004cd7",
					  "5c7fc87d2e221644f31c0298",
					  "5cda9bcfd7f00c0c0b53e900",
					  "59f8a37386f7747af3328f06",
					  "619386379fb0c665d5490dbe",
					  "5c87ca002e221600114cb150",
					  "59fc48e086f77463b1118392",
					  "5fce0cf655375d18a253eff0",
					  "64806bdd26c80811d408d37a",
					  "64807a29e5ffe165600abc97",
					  "5cf4fb76d7f00c065703d3ac",
					  "65169d5b30425317755f8e25",
					  "648067db042be0705c0b3009",
					  "558032614bdc2de7118b4585",
					  "58c157be86f77403c74b2bb6",
					  "58c157c886f774032749fb06",
					  "591af28e86f77414a27a9e1d",
					  "5c1cd46f2e22164bef5cfedb",
					  "5c1bc4812e22164bef5cfde7",
					  "5c1bc5612e221602b5429350",
					  "5c1bc5af2e221602b412949b",
					  "5c1bc5fb2e221602b1779b32",
					  "5c1bc7432e221602b412949d",
					  "5c1bc7752e221602b1779b34",
					  "6267c6396b642f77f56f5c1c",
					  "646f6322f43d0c5d62063715",
					  "661e52e29c8b4dadef008577",
					  "661e53149c8b4dadef008579",
					  "661e52415be02310ed07a07a",
					  "661e52b5b099f32c28003586"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "66803142e3e7eb26e8004cd6",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "6680304edadb7aa61d00cef0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
				  "668031705014e211b4078046",
				  "66866fe776d1a87cd80fd388",
				  "6686700a2b934a68630a7fe6",
				  "66867023c3d473265104f384",
				  "668670432b934a68630a7fe8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ];
		uzi18._props.ammoCaliber = "Caliber9x18PM";
		uzi18._props.defAmmo = "57371eb62459776125652ac1";
		setLocale(uzi18, {
			name: "Uzi-18 MOD Makarov 9x18mm SMG",
			shortName: "Uzi-18",
			description: "Uzi-18 MOD Makarov, Customized to chamber for 9x18mm"
		});
		//mp5charge1 smg
        mp5charge1._props.ConflictingItems = [
			"5926f2e086f7745aae644231",
			"5926c0df86f77462f647f764"
		];
		//mp5charge2 smg
        mp5charge2._props.ConflictingItems = [
			"5d2f261548f03576f500e7b7"
		];
		//mp5sdb smg
        mp5sdb._props.Slots = [
			{
			  "_id": "5926f2e086f7745aae644232",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "5926f2e086f7745aae644231",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5926f34786f77469195bfe92"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5926f2e086f7745aae644233",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_rear",
			  "_parent": "5926f2e086f7745aae644231",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5926d2be86f774134d668e4e"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5926f2e086f7745aae644234",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5926f2e086f7745aae644231",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5926d3c686f77410de68ebc8",
					  "5926d40686f7740f152b6b7e",
					  "5c07c9660db834001a66b588"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5926f2e086f7745aae644235",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "5926f2e086f7745aae644231",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5926d33d86f77410de68ebc0",
					  "5943ee5a86f77413872d25ec"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5926f2e086f7745aae644236",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "5926f2e086f7745aae644231",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5926dad986f7741f82604363",
					  "5a966ec8a2750c00171b3f36"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ];
		//mp5k smg
        mp5k._props.BackgroundColor = "default";
        mp5k._props.Chambers = [
            {
                "_id": "5d2f0d8048f0356c925bc3b5",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5d2f0d8048f0356c925bc3b0",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        mp5k._props.Slots = [
			{
			  "_id": "5d2f0d8048f0356c925bc3b2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5d2f0d8048f0356c925bc3b0",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5d2f213448f0355009199284",
					  "5926c3b286f774640d189b6b",
					  "ca525c0ecc13667bd1ef357c",
					  "5a351711c4a282000b1521a4"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5d2f0d8048f0356c925bc3b3",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5d2f0d8048f0356c925bc3b0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5d2f261548f03576f500e7b7",
					  "5926f2e086f7745aae644231",
					  "5926c0df86f77462f647f764"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5d2f0d8048f0356c925bc3b4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "5d2f0d8048f0356c925bc3b0",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5d2f2d5748f03572ec0c0139",
					  "5926c32286f774616e42de99"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		mp5k._props.ammoCaliber = "Caliber9x18PM";
		mp5k._props.defAmmo = "57371eb62459776125652ac1";
		mp5k._props.defMagType = "5d2f213448f0355009199284";
		setLocale(mp5k, {
			name: "MP5k-18 MOD Makarov 9x18mm SMG",
			shortName: "MP5k-18",
			description: "MP5k-18 MOD Makarov, Customized to chamber for 9x18mm"
		});
		//kedrmag1 mag
        kedrmag1._props.Cartridges = [
            {
                "_id": "57d14e6b24597714020ae825",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "57d14e1724597714010c3f4b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//kedrmag2 mag
        kedrmag2._props.Cartridges = [
            {
                "_id": "57d15ad52459775a79095e23",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "57d1519e24597714373db79d",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//kedrmag3 mag
        kedrmag3._props.Cartridges = [
            {
                "_id": "66875e43f45860ac8bbe832f",
                "_max_count": 55,
                "_name": "cartridges",
                "_parent": "a483029913455f81127fd070",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//kedrbsup smg
        kedrbsup._props.Slots = [
            {
			  "_id": "57f3c8bc2459773c9c1f3509",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "57f3c7e024597738ea4ba286",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57f3c8cc2459773ec4480328"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
		//kedrb smg
        kedrb._props.BackgroundColor = "default";
        kedrb._props.Chambers = [
            {
                "_id": "57f3c75e24597738eb6c49da",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "57f3c6bd24597738e730fa2f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        kedrb._props.Slots = [
			{
			  "_id": "57f3c7872459773c9c1f34dd",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "57f3c6bd24597738e730fa2f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57d152ec245977144076ccdf"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "57f3c7a524597738e8253ce4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "57f3c6bd24597738e730fa2f",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57f3c7e024597738ea4ba286"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "57f3caf424597738eb6c4a68",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "57f3c6bd24597738e730fa2f",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "57d14e1724597714010c3f4b",
					  "57d1519e24597714373db79d",
					  "a483029913455f81127fd070"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			}
		  ];
		kedrb._props.defMagType = "57d14e1724597714010c3f4b";
		// 9X21 GZ/////////////////////////////////////////////////////////////////////////////////
		//stm9 smg
        stm9._props.BackgroundColor = "orange";
        stm9._props.Chambers = [
            {
                "_id": "60339954d62c9b14ed777c0d",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "60339954d62c9b14ed777c06",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        stm9._props.Slots = [
			{
			  "_id": "60339954d62c9b14ed777c08",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5c0e2ff6d174af02a1659d4a",
					  "5a33e75ac4a2826c6e06d759",
					  "55d4b9964bdc2d1d4e8b456e",
					  "571659bb2459771fb2755a12",
					  "602e71bd53a60014f9705bfa",
					  "6113c3586c780c1e710c90bc",
					  "6113cc78d3a39d50044c065a",
					  "6113cce3d92c473c770200c7",
					  "5cc9bcaed7f00c011c04e179",
					  "5bb20e18d4351e00320205d5",
					  "5bb20e0ed4351e3bac1212dc",
					  "6193dcd0f8ee7e52e4210a28",
					  "5d025cc1d7ad1a53845279ef",
					  "5c6d7b3d2e221600114c9b7d",
					  "57c55efc2459772d2c6271e7",
					  "57af48872459771f0b2ebf11",
					  "57c55f092459772d291a8463",
					  "57c55f112459772d28133310",
					  "57c55f172459772d27602381",
					  "5a339805c4a2826c6e06d73d",
					  "55802f5d4bdc2dac148b458f",
					  "5d15cf3bd7ad1a67e71518b2",
					  "59db3a1d86f77429e05b4e92",
					  "5fbcbd6c187fea44d52eda14",
					  "59db3acc86f7742a2c4ab912",
					  "59db3b0886f77429d72fb895",
					  "615d8faecabb9b7ad90f4d5d",
					  "5b07db875acfc40dc528a5f6",
					  "63f5feead259b42f0b4d6d0f",
					  "652911675ae2ae97b80fdf3c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c09",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5a718b548dc32e000d46d262",
					  "630769c4962d0247b029dc60",
					  "5a718f958dc32e00094b97e7"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "60339954d62c9b14ed777c0a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "602e63fb6335467b0c5ac94d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c0b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock_001",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a33ca0fc4a282000d72292f",
					  "5c0faeddd174af02a962601f",
					  "5649be884bdc2d79388b4577",
					  "5d120a10d7ad1a4e1026ba85",
					  "5b0800175acfc400153aebd4",
					  "5947e98b86f774778f1448bc",
					  "5947eab886f77475961d96c5",
					  "602e3f1254072b51b239f713",
					  "5c793fb92e221644f31bfb64",
					  "5c793fc42e221600114ca25d",
					  "591aef7986f774139d495f03",
					  "591af10186f774139d495f0e",
					  "627254cc9c563e6e442c398f",
					  "638de3603a1a4031d8260b8c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c0c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5c0faf68d174af02a96260b8",
					  "56ea7165d2720b6e518b4583",
					  "55d44fd14bdc2d962f8b456e",
					  "5ea16d4d5aad6446a939753d",
					  "5bb20dbcd4351e44f824c04e",
					  "6033749e88382f4fab3fd2c5",
					  "5b2240bf5acfc40dc528af69",
					  "5d44334ba4b9362b346d1948",
					  "5f633ff5c444ce7e3c30a006",
					  "651bf5617b3b552ef6712cb7"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "6033d3b2af437007501f2b03",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical_000",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "602f85fd9b513876d4338d9c",
					  "60338ff388382f4fab3fd2c8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ];
		stm9._props.ammoCaliber = "Caliber9x21";
        stm9._props.defAmmo = "573719762459775a626ccbc1";
		stm9._props.defMagType = "5a718b548dc32e000d46d262";
		setLocale(stm9, {
			name: "STM-21 MOD Gyurza 9x21mm SMG",
			shortName: "STM-21",
			description: "STM-21 MOD Gyurza, Customized to chamber for 9x21mm"
		});
		//saiga9mag1 mag
        saiga9mag1._props.Cartridges = [
            {
                "_id": "5c0673fb0db8340023300273",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5c0673fb0db8340023300271",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga9mag2 mag
        saiga9mag2._props.Cartridges = [
            {
                "_id": "5c0672ed0db834001b7353f5",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5c0672ed0db834001b7353f3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga9mag3 mag
        saiga9mag3._props.Cartridges = [
            {
                "_id": "599860ac86f77436b225ed1b",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "599860ac86f77436b225ed1a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga9mag4 mag
        saiga9mag4._props.Cartridges = [
            {
                "_id": "6749c40822a2740bb408d068",
                "_max_count": 50,
                "_name": "cartridges",
                "_parent": "6749c40822a2740bb408d066",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga9 smg
		saiga9._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.15,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "orange",
		  "BaseMalfunctionChance": 0.1771,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.13,
		  "Chambers": [
			{
			  "_id": "59985ce986f774198d5d2c08",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5a269f97c4a282000b151807",
						"5a26abfac4a28232980eabff",
						"5a26ac06c4a282000c5a90a8",
						"5a26ac0ec4a28200741e1e18",
						"6576f4708ca9c4381d16cd9d",
						"6576f93989f0062e741ba952"
					],
					"MaxStackCount": 0
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": true,
		  "ConflictingItems": [],
		  "CoolFactorGun": 3.168,
		  "CoolFactorGunMods": 1.0575,
		  "Description": "weapon_izhmash_pp-19-01_9x19",
		  "DeviationCurve": 1.9,
		  "DeviationMax": 15,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "SubMachineGun",
		  "Durability": 95,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 35,
		  "ExamineExperience": 8,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": true,
		  "FoldedSlot": "mod_stock",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 2.35,
		  "HeatFactorGun": 0.9452,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 50,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_ar",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_izhmash_pp-19-01_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 10000,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.3,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/pp-19-01/weapon_izhmash_pp-19-01_9x19_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Rare",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.03,
		  "RecoilCategoryMultiplierHandRotation": 0.2,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.25,
			"z": 0
		  },
		  "RecoilDampingHandRotation": 0.84,
		  "RecoilForceBack": 270,
		  "RecoilForceUp": 58,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.45,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 3.1,
		  "RecoilStableAngleIncreaseStep": 2.3,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 8,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 59,
		  "RepairSpeed": 15,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": -0.1,
			"z": -0.03
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.27,
			"z": -0.08
		  },
		  "ShortName": "weapon_izhmash_pp-19-01_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 200,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": 6,
				"y": -6,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "StartShotIndex": 1
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "59985d9386f7742a0913990a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5f6341043ada5942720e2dc5",
					  "6087e663132d4d12c81fd96b",
					  "5beec8ea0db834001a6f9dbf",
					  "5649ad3f4bdc2df8348b4585",
					  "5649ade84bdc2d1b2b8b4587",
					  "59e62cc886f77440d40b52a1",
					  "5a0071d486f77404e23a12b2",
					  "57e3dba62459770f0c32322b",
					  "5cf54404d7f00c108840b2ef",
					  "5e2192a498a36665e8337386",
					  "5b30ac585acfc433000eb79c",
					  "59e6318286f77444dd62c4cc",
					  "5cf50850d7f00c056e24104c",
					  "5cf508bfd7f00c056e24104e",
					  "5947f92f86f77427344a76b1",
					  "5947fa2486f77425b47c1a9b",
					  "5c6bf4aa2e2216001219b0ae",
					  "5649ae4a4bdc2d1b2b8b4588",
					  "5998517986f7746017232f7e",
					  "623c3be0484b5003161840dc",
					  "628c9ab845c59e5b80768a81",
					  "628a664bccaab13006640e47",
					  "63f4da90f31d4a33b87bd054",
					  "648ae3e356c6310a830fc291",
					  "651580dc71a4f10aec4b6056"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "59985e2686f77427a674c43e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cf50fc5d7f00c056c53f83c",
					  "5ac78eaf5acfc4001926317a",
					  "599851db86f77467372f0a18"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985e3586f774265b6600af",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6130ca3fd92c473c77020dbd",
					  "5648ac824bdc2ded0b8b457d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985e5086f77427a674c448",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5c0673fb0db8340023300271",
					  "5c0672ed0db834001b7353f3",
					  "02f02bb19bb1945000000000",
					  "6749c40822a2740bb408d066"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "59985e8f86f77427a674c44d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5998597786f77414ea6da093",
					  "5998598e86f7740b3f498a86",
					  "59bffc1f86f77435b128b872",
					  "5a9fb739a2750c003215717f",
					  "5c6165902e22160010261b28",
					  "5a32a064c4a28200741e22de",
					  "59bfc5c886f7743bf6794e62"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985e9f86f774267339c6c0",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "59985a6c86f77414ec448d17",
					  "59985a8086f77414ec448d1a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985eab86f7742d5d28aab7",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_rear",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "599860e986f7743bb57573a6"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985eba86f7742d5d28aabc",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_scope",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5947db3f86f77447880cf76f",
					  "6113d6c3290d254f5e6b27db",
					  "57486e672459770abd687134",
					  "618a5d5852ecee1505530b2a",
					  "5c82342f2e221644f31c060e",
					  "576fd4ec2459777f0b518431",
					  "5c82343a2e221644f31c0611",
					  "5cf638cbd7f00c06595bc936",
					  "5a7c74b3e899ef0014332c29",
					  "591ee00d86f774592f7b841e",
					  "5d0a29ead7ad1a0026013f27",
					  "618a75c9a3884f56c957ca1b",
					  "57acb6222459771ec34b5cb0",
					  "5c90c3622e221601da359851",
					  "638db77630c4240f9e06f8b6",
					  "6544d4187c5457729210d277",
					  "65f1b1176dbd6c5ba2082eed"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59ccd16e86f77428fc798735",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_gas_block",
			  "_parent": "59f9cabd86f7743a10721f46",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "59ccd11386f77428f24a488f",
					  "65ae4f57e343f0acc00824da",
					  "676177df1f08ed5e8800b7ae"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": -17.9,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.4,
				  "CurveTimeMultiply": 1.4,
				  "CurveValueMultiply": 0.6,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.002,
				  "CurveTimeMultiply": 6,
				  "CurveValueMultiply": 0.004,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.05,
				  "CurveTimeMultiply": 0.7,
				  "CurveValueMultiply": 0.09,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "CameraRotation"
			  }
			]
		  },
		  "Weight": 1.809,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber9x21",
		  "bEffDist": 200,
		  "bFirerate": 700,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5a26abfac4a28232980eabff",
		  "defMagType": "5c0673fb0db8340023300271",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 0,
		  "weapClass": "smg",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "primary"
		};
		setLocale(saiga9, {
			name: "PP-21 MOD Gyurza 9x21mm SMG",
			shortName: "PP-21",
			description: "PP-21 MOD Gyurza, Customized to chamber for 9x21mm with PP-19 mags"
		});
		//sr2m smg
        sr2m._props.BackgroundColor = "orange";
		sr2m._props.defMagType = "633a98eab8b0506e48497c1a";
		sr2m._props.Slots = [
			{
			  "_id": "62e14904c2699c0ec93adc48",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "62e14904c2699c0ec93adc47",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "62e153bcdb1a5c41971c1b5b",
					  "633a98eab8b0506e48497c1a",
					  "687c41fb7d3612ea41c3a822"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "62e14904c2699c0ec93adc49",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "62e14904c2699c0ec93adc47",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e2a7138e1ac9380579c122",
					  "62e2a754b6c0ee2f230cee0f"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "62e14904c2699c0ec93adc50",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "62e14904c2699c0ec93adc47",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e292e7b6c0ee2f230cee00",
					  "62e2969582ebf260c20539c2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "62e1535fc2699c0ec93adc55",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "62e14904c2699c0ec93adc47",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e27a7865f0b1592a49e17b"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "62e154e1c2699c0ec93adc56",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "62e14904c2699c0ec93adc47",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e15547db1a5c41971c1b5e",
					  "637ba19df7ca6372bf2613d7"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "637b9c95551ab530cf46d09c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistolgrip",
			  "_parent": "62e14904c2699c0ec93adc47",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "637b9c37b7e3bc41b21ce71a",
					  "637ba29bf7ca6372bf2613db"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		//klin smg
        klin._props.BackgroundColor = "orange";
        klin._props.Chambers = [
            {
                "_id": "57f4cbad245977379f1ded64",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "57f4c844245977379d5c14d1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        klin._props.Slots = [
			{
			  "_id": "57f4cc31245977379c268554",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "57f4c844245977379d5c14d1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57d152ec245977144076ccdf"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "57f4cc65245977379f1ded66",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "57f4c844245977379d5c14d1",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5c0673fb0db8340023300271",
					  "5c0672ed0db834001b7353f3",
					  "02f02bb19bb1945000000000",
					  "6749c40822a2740bb408d066"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "57f4cc8624597737a2564363",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "57f4c844245977379d5c14d1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "57ee59b42459771c7b045da5"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ];
		klin._props.ammoCaliber = "Caliber9x21";
        klin._props.defAmmo = "5a26abfac4a28232980eabff";
		klin._props.defMagType = "5c0673fb0db8340023300271";
		setLocale(klin, {
			name: "Klin-21 MOD Gyurza 9x21mm Magazine",
			shortName: "Klin-21",
			description: "Klin-21 MOD Gyurza, Customized to chamber for 9x21mm with PP-19 mags"
		});
		// 7.62X25 TT/////////////////////////////////////////////////////////////////////////////
		//iso33mag1 mag
        iso33mag1._props.Cartridges = [
            {
                "_id": "5a351711c4a282000b1521a5",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5a351711c4a282000b1521a4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5735ff5c245977640e39ba7e",
								"573601b42459776410737435",
								"573602322459776445391df1",
								"5736026a245977644601dc61",
								"573603562459776430731618",
								"573603c924597764442bd9cb",
								"5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(iso33mag1, {
			name: "ISO-TT20 MOD Tokarev 7.62x25mm Magazine",
			shortName: "ISO-TT20",
			description: "ISO-TT30 a 20-Round Magazinee for 7.62x25mm"
		});
		//iso33mag2 mag
        iso33mag2._props.Cartridges = [
            {
                "_id": "5a351711c4a282000b1521a5",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5a351711c4a282000b1521a4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5735ff5c245977640e39ba7e",
								"573601b42459776410737435",
								"573602322459776445391df1",
								"5736026a245977644601dc61",
								"573603562459776430731618",
								"573603c924597764442bd9cb",
								"5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(iso33mag2, {
			name: "ISO-TT30 7.62x25mm 30-Round Magazine",
			shortName: "ISO-TT30",
			description: "ISO-TT30 a 30-Round Magazinee for 7.62x25mm"
		});
		//iso33mag3 mag
        iso33mag3._props.Cartridges = [
            {
                "_id": "5a351711c4a282000b1521a5",
                "_max_count": 50,
                "_name": "cartridges",
                "_parent": "5a351711c4a282000b1521a4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5735ff5c245977640e39ba7e",
								"573601b42459776410737435",
								"573602322459776445391df1",
								"5736026a245977644601dc61",
								"573603562459776430731618",
								"573603c924597764442bd9cb",
								"5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(iso33mag3, {
			name: "ISO-TT20 MOD Tokarev 7.62x25mm Magazine",
			shortName: "ISO-TT20",
			description: "ISO-TT30 a 50-Round Magazinee for 7.62x25mm"
		});
		//iso33 smg
        iso33._props.BackgroundColor = "yellow";
		iso33._props.Slots = [
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "043043F150F1504300000000",
					  "043043F151F1514300000000",
					  "043A43F150F15A4300000000",
					  "043B43F150F15B4300000000",
					  "043C43F150F15C4300000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "02F12FF152F1521110000000",
					  "02F02FF152F1520000000000",
					  "02F22FF152F1522220000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "042042F152F1520000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "047047F151F1510000000000",
					  "047A47F151F151A470000000",
					  "047B47F151F151B470000000",
					  "047C47F151F151C470000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		iso33._props.Chambers = [
            {
                "_id": "60339954d62c9b14ed777c0d",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "60339954d62c9b14ed777c06",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5735ff5c245977640e39ba7e",
								"573601b42459776410737435",
								"573602322459776445391df1",
								"5736026a245977644601dc61",
								"573603562459776430731618",
								"573603c924597764442bd9cb",
								"5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		iso33._props.ammoCaliber = "Caliber762x25TT";
        iso33._props.defAmmo = "5736026a245977644601dc61";
		iso33._props.defMagType = "02F12FF152F1521110000000";
		setLocale(iso33, {
			name: "ISO-762 MOD Tokarev 7.62x25mm SMG",
			shortName: "ISO-762",
			description: "An ISO-762 MOD Tokarev, Customized to chamber 7.62x25mm"
		});
		//pp33 smg
        pp33._props.BackgroundColor = "yellow";
        pp33._props.Chambers = [
            {
                "_id": "59985ce986f774198d5d2c08",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "59984ab886f7743e98271174",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5735ff5c245977640e39ba7e",
								"573601b42459776410737435",
								"573602322459776445391df1",
								"5736026a245977644601dc61",
								"573603562459776430731618",
								"573603c924597764442bd9cb",
								"5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        pp33._props.Slots = [
			{
			  "_id": "59985d9386f7742a0913990a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5f6341043ada5942720e2dc5",
					  "6087e663132d4d12c81fd96b",
					  "5beec8ea0db834001a6f9dbf",
					  "5649ad3f4bdc2df8348b4585",
					  "5649ade84bdc2d1b2b8b4587",
					  "59e62cc886f77440d40b52a1",
					  "5a0071d486f77404e23a12b2",
					  "57e3dba62459770f0c32322b",
					  "5cf54404d7f00c108840b2ef",
					  "5e2192a498a36665e8337386",
					  "5b30ac585acfc433000eb79c",
					  "59e6318286f77444dd62c4cc",
					  "5cf50850d7f00c056e24104c",
					  "5cf508bfd7f00c056e24104e",
					  "5947f92f86f77427344a76b1",
					  "5947fa2486f77425b47c1a9b",
					  "5c6bf4aa2e2216001219b0ae",
					  "5649ae4a4bdc2d1b2b8b4588",
					  "5998517986f7746017232f7e",
					  "623c3be0484b5003161840dc",
					  "628c9ab845c59e5b80768a81",
					  "628a664bccaab13006640e47",
					  "63f4da90f31d4a33b87bd054",
					  "648ae3e356c6310a830fc291",
					  "651580dc71a4f10aec4b6056"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "59985e2686f77427a674c43e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cf50fc5d7f00c056c53f83c",
					  "5ac78eaf5acfc4001926317a",
					  "599851db86f77467372f0a18"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985e3586f774265b6600af",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6130ca3fd92c473c77020dbd",
					  "5648ac824bdc2ded0b8b457d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985e5086f77427a674c448",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "6881c0dd2f0aaea90068aa12",
					  "5ea034eb5aad6446a939737b",
					  "5ea034f65aad6446a939737e"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "59985e8f86f77427a674c44d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5998597786f77414ea6da093",
					  "5998598e86f7740b3f498a86",
					  "59bffc1f86f77435b128b872",
					  "5a9fb739a2750c003215717f",
					  "5c6165902e22160010261b28",
					  "5a32a064c4a28200741e22de",
					  "59bfc5c886f7743bf6794e62"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985e9f86f774267339c6c0",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "59985a6c86f77414ec448d17",
					  "59985a8086f77414ec448d1a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985eab86f7742d5d28aab7",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_rear",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "599860e986f7743bb57573a6"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59985eba86f7742d5d28aabc",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_scope",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5947db3f86f77447880cf76f",
					  "6113d6c3290d254f5e6b27db",
					  "57486e672459770abd687134",
					  "618a5d5852ecee1505530b2a",
					  "5c82342f2e221644f31c060e",
					  "576fd4ec2459777f0b518431",
					  "5c82343a2e221644f31c0611",
					  "5cf638cbd7f00c06595bc936",
					  "5a7c74b3e899ef0014332c29",
					  "591ee00d86f774592f7b841e",
					  "5d0a29ead7ad1a0026013f27",
					  "618a75c9a3884f56c957ca1b",
					  "57acb6222459771ec34b5cb0",
					  "5c90c3622e221601da359851",
					  "638db77630c4240f9e06f8b6",
					  "6544d4187c5457729210d277",
					  "65f1b1176dbd6c5ba2082eed"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59ccd16e86f77428fc798735",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_gas_block",
			  "_parent": "59984ab886f7743e98271174",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "59ccd11386f77428f24a488f",
					  "65ae4f57e343f0acc00824da",
					  "676177df1f08ed5e8800b7ae"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ];
		pp33._props.ammoCaliber = "Caliber762x25TT";
        pp33._props.defAmmo = "5736026a245977644601dc61";
		pp33._props.defMagType = "6881c0dd2f0aaea90068aa12";
		setLocale(pp33, {
			name: "PP-762 MOD Tokarev 7.62x25mm SMG",
			shortName: "PP-762",
			description: "A PP-762 MOD Tokarev, Customized to chamber 7.62x25mm"
		});
		//srttmag1 mag
		srttmag1._props.Cartridges = [
            {
                "_id": "633a98eab8b0506e48497c1b",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "633a98eab8b0506e48497c1a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5735ff5c245977640e39ba7e",
							  "573601b42459776410737435",
							  "573602322459776445391df1",
							  "5736026a245977644601dc61",
							  "573603562459776430731618",
							  "573603c924597764442bd9cb",
							  "5735fdcd2459776445391d61",
							  "5a269f97c4a282000b151807",
							  "5a26abfac4a28232980eabff",
							  "5a26ac06c4a282000c5a90a8",
							  "5a26ac0ec4a28200741e1e18",
							  "6576f93989f0062e741ba952",
							  "6576f4708ca9c4381d16cd9d"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(srttmag1, {
			name: "SR-20 custom 20-Round Magazine",
			shortName: "SR-20",
			description: "An SR-20 custom 20-Round Magazine"
		});
		//srttmag2 mag
		srttmag2._props.Cartridges = [
            {
                "_id": "62e153bcdb1a5c41971c1b5c",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "62e153bcdb1a5c41971c1b5b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5735ff5c245977640e39ba7e",
							  "573601b42459776410737435",
							  "573602322459776445391df1",
							  "5736026a245977644601dc61",
							  "573603562459776430731618",
							  "573603c924597764442bd9cb",
							  "5735fdcd2459776445391d61",
							  "5a269f97c4a282000b151807",
							  "5a26abfac4a28232980eabff",
							  "5a26ac06c4a282000c5a90a8",
							  "5a26ac0ec4a28200741e1e18",
							  "6576f93989f0062e741ba952",
							  "6576f4708ca9c4381d16cd9d"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(srttmag2, {
			name: "SR-30 custom 30-Round Magazine",
			shortName: "SR-30",
			description: "An SR-30 custom 30-Round Magazine"
		});
		//srttmag3 mag
		srttmag3._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "62e153bcdb1a5c41971c1b5c",
			  "_max_count": 40,
			  "_name": "cartridges",
			  "_parent": "687c41fb7d3612ea41c3a822",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5735ff5c245977640e39ba7e",
					  "573601b42459776410737435",
					  "573602322459776445391df1",
					  "5736026a245977644601dc61",
					  "573603562459776430731618",
					  "573603c924597764442bd9cb",
					  "5735fdcd2459776445391d61",
					  "5a269f97c4a282000b151807",
					  "5a26abfac4a28232980eabff",
					  "5a26ac06c4a282000c5a90a8",
					  "5a26ac0ec4a28200741e1e18",
					  "6576f93989f0062e741ba952",
					  "6576f4708ca9c4381d16cd9d"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [],
		  "Description": "mag_pp-91_zmz_pp-91_std_9x18pm_20",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -1,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 0,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_pp-91_zmz_pp-91_std_9x18pm_20",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_sr2m_tochmash_9x21_30.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Superrare",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_pp-91_zmz_pp-91_std_9x18pm_20",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.17,
		  "Width": 1,
		  "magAnimationIndex": 1
		};
		setLocale(srttmag3, {
			name: "SR-40 custom 40-Round Magazine",
			shortName: "SR-40",
			description: "An SR-40 custom 40-Round Magazine"
		});
		// srtt smg
		srtt._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.25,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BaseMalfunctionChance": 0.1771,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.23,
		  "Chambers": [
			{
			  "_id": "62e14904c2699c0ec93adc51",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": true,
		  "ConflictingItems": [],
		  "CoolFactorGun": 3.168,
		  "CoolFactorGunMods": 1.0272,
		  "Description": "weapon_hk_mp7a1_46x30",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "SubMachineGun",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 59,
		  "ExamineExperience": 8,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": true,
		  "FoldedSlot": "mod_stock",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1.75,
		  "HeatFactorGun": 1.0816,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 50,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_ar",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_hk_mp7a1_46x30",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 6500,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.3,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/sr2m/weapon_tochmash_sr2m_veresk_9x21_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 28,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Rare",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.03,
		  "RecoilCategoryMultiplierHandRotation": 0.2,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.32,
			"z": -0.02
		  },
		  "RecoilDampingHandRotation": 0.84,
		  "RecoilForceBack": 234,
		  "RecoilForceUp": 54,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.45,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 3.2,
		  "RecoilStableAngleIncreaseStep": 2.2,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 10,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 221,
		  "RepairSpeed": 15,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": -0.13,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.38,
			"z": -0.11
		  },
		  "ShortName": "weapon_hk_mp7a1_46x30",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 200,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": 6,
				"y": -6,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "StartShotIndex": 1
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "62e14904c2699c0ec93adc48",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "62e153bcdb1a5c41971c1b5b",
					  "633a98eab8b0506e48497c1a",
					  "687c41fb7d3612ea41c3a822"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "62e14904c2699c0ec93adc49",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_muzzle",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e2a7138e1ac9380579c122",
					  "62e2a754b6c0ee2f230cee0f"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "62e14904c2699c0ec93adc50",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e292e7b6c0ee2f230cee00",
					  "62e2969582ebf260c20539c2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "62e1535fc2699c0ec93adc55",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e27a7865f0b1592a49e17b"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "62e154e1c2699c0ec93adc56",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62e15547db1a5c41971c1b5e",
					  "637ba19df7ca6372bf2613d7"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "637b9c95551ab530cf46d09c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistolgrip",
			  "_parent": "020020AACBBCFB0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "637b9c37b7e3bc41b21ce71a",
					  "637ba29bf7ca6372bf2613db"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 13,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.5,
				  "CurveTimeMultiply": 1.4,
				  "CurveValueMultiply": 0.7,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.003,
				  "CurveTimeMultiply": 6,
				  "CurveValueMultiply": 0.005,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.055,
				  "CurveTimeMultiply": 0.75,
				  "CurveValueMultiply": 0.1,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "CameraRotation"
			  }
			]
		  },
		  "Weight": 0.938,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber762x25TT",
		  "bEffDist": 200,
		  "bFirerate": 950,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5736026a245977644601dc61",
		  "defMagType": "633a98eab8b0506e48497c1a",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 0,
		  "weapClass": "smg",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "primary"
		};
		setLocale(srtt, {
			name: "SR-TT MOD Beresk 7.62x25mm SMG",
			shortName: "SR-TT",
			description: "An SR-TT MOD Beresk, Customized to chamber 7.62x25mm"
		});
		//ppshmag2 mag
		ppshmag2._props.Cartridges = [
            {
                "_id": "5ea034f65aad6446a9397380",
                "_max_count": 55,
                "_name": "cartridges",
                "_parent": "5ea034f65aad6446a939737e",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5735ff5c245977640e39ba7e",
							  "573601b42459776410737435",
							  "573602322459776445391df1",
							  "5736026a245977644601dc61",
							  "573603562459776430731618",
							  "573603c924597764442bd9cb",
							  "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//ppshmag1 mag
		setLocale(ppshmag1, {
			name: "PP762 25-Round Magazine",
			shortName: "PP7-25",
			description: "A PP762 25-Round magazine for 7.62x25mm"
		});
		ppshmag1._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5ea034eb5aad6446a939737d",
			  "_max_count": 25,
			  "_name": "cartridges",
			  "_parent": "5ea034eb5aad6446a939737b",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5735ff5c245977640e39ba7e",
					  "573601b42459776410737435",
					  "573602322459776445391df1",
					  "5736026a245977644601dc61",
					  "573603562459776430731618",
					  "573603c924597764442bd9cb",
					  "5735fdcd2459776445391d61"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 20,
		  "ConflictingItems": [],
		  "Description": "mag_ppsh_zis_std_762x25_35",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -3,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 20,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.045,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_ppsh_zis_std_762x25_35",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_ppsh_zis_std_762x25_35.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Common",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_ppsh_zis_std_762x25_35",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.38,
		  "Width": 1,
		  "magAnimationIndex": 1
		};
		//ppsh smg
        ppsh._props.BackgroundColor = "yellow";
		ppsh._props.defMagType = "6881c0dd2f0aaea90068aa12";
		ppsh._props.Slots = [
			{
			  "_id": "5ea03f7400685063ec28bfab",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5ea03f7400685063ec28bfa8",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ea03e9400685063ec28bfa4",
					  "5bfe86a20db834001d23e8f7",
					  "5a788169c5856700142fdd9e"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5ea03f7400685063ec28bfad",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5ea03f7400685063ec28bfa8",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "6881c0dd2f0aaea90068aa12",
					  "5ea034eb5aad6446a939737b",
					  "5ea034f65aad6446a939737e"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5ea03f7400685063ec28bfaf",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5ea03f7400685063ec28bfa8",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ea03e5009aa976f2e7a514b"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5ea06b13fadf1d18c87b0774",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5ea03f7400685063ec28bfa8",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ea02bb600685063ec28bfa1"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		// 5.7X28 FN///////////////////////////////////////////////////////////////////////////////////
		//superi57 smg
		superi57._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.16,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "violet",
		  "BaseMalfunctionChance": 0.1771,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.01,
		  "Chambers": [
			{
			  "_id": "5ba26383d4351e00334c93de",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "5ba26383d4351e00334c93d9",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": true,
		  "ConflictingItems": [],
		  "CoolFactorGun": 3.168,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_stmarms_stm_9_9x19",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "SubMachineGun",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 59,
		  "ExamineExperience": 8,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1.95,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 100,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_ar",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.03,
		  "MaxRepairKitDegradation": 0.025,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": -0.6439986,
			"z": -0.05
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_stmarms_stm_9_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 4400,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.3,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/superi46/weapon_superi46_46x30_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Rare",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.03,
		  "RecoilCategoryMultiplierHandRotation": 0.2,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.24,
			"z": 0
		  },
		  "RecoilDampingHandRotation": 0.85,
		  "RecoilForceBack": 190,
		  "RecoilForceUp": 40,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.45,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 3.5,
		  "RecoilStableAngleIncreaseStep": 2.2,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 8,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 146,
		  "RepairSpeed": 15,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": -0.1,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "ShortName": "weapon_stmarms_stm_9_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 200,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": 6,
				"y": -6,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "StartShotIndex": 1
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "60339954d62c9b14ed777c08",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5c0e2ff6d174af02a1659d4a",
					  "5a33e75ac4a2826c6e06d759",
					  "55d4b9964bdc2d1d4e8b456e",
					  "571659bb2459771fb2755a12",
					  "602e71bd53a60014f9705bfa",
					  "6113c3586c780c1e710c90bc",
					  "6113cc78d3a39d50044c065a",
					  "6113cce3d92c473c770200c7",
					  "5cc9bcaed7f00c011c04e179",
					  "5bb20e18d4351e00320205d5",
					  "5bb20e0ed4351e3bac1212dc",
					  "6193dcd0f8ee7e52e4210a28",
					  "5d025cc1d7ad1a53845279ef",
					  "5c6d7b3d2e221600114c9b7d",
					  "57c55efc2459772d2c6271e7",
					  "57af48872459771f0b2ebf11",
					  "57c55f092459772d291a8463",
					  "57c55f112459772d28133310",
					  "57c55f172459772d27602381",
					  "5a339805c4a2826c6e06d73d",
					  "55802f5d4bdc2dac148b458f",
					  "5d15cf3bd7ad1a67e71518b2",
					  "59db3a1d86f77429e05b4e92",
					  "5fbcbd6c187fea44d52eda14",
					  "59db3acc86f7742a2c4ab912",
					  "59db3b0886f77429d72fb895",
					  "615d8faecabb9b7ad90f4d5d",
					  "5b07db875acfc40dc528a5f6",
					  "63f5feead259b42f0b4d6d0f",
					  "652911675ae2ae97b80fdf3c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "02F02FBEF1BEF15150000000",
					  "02F42FBEF1BEF40400000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "042042BEF1BEF10000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "60339954d62c9b14ed777c0b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock_001",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a33ca0fc4a282000d72292f",
					  "5c0faeddd174af02a962601f",
					  "5649be884bdc2d79388b4577",
					  "5d120a10d7ad1a4e1026ba85",
					  "5b0800175acfc400153aebd4",
					  "5947e98b86f774778f1448bc",
					  "5947eab886f77475961d96c5",
					  "602e3f1254072b51b239f713",
					  "5c793fb92e221644f31bfb64",
					  "5c793fc42e221600114ca25d",
					  "591aef7986f774139d495f03",
					  "591af10186f774139d495f0e",
					  "627254cc9c563e6e442c398f",
					  "638de3603a1a4031d8260b8c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "04C04CBEF1BEF10000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "6033d3b2af437007501f2b03",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical_000",
			  "_parent": "60339954d62c9b14ed777c06",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "602f85fd9b513876d4338d9c",
					  "60338ff388382f4fab3fd2c8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 18,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.4,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 0.7,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 3,
				  "CurveValueMultiply": 0.001,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.09,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.15,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "CameraRotation"
			  }
			]
		  },
		  "Weight": 0.35,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber57x28",
		  "bEffDist": 500,
		  "bFirerate": 700,
		  "bHearDist": 70,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5cc80f8fe4a949033b0224a2",
		  "defMagType": "02F02FBEF1BEF15150000000",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": true,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 0,
		  "weapClass": "smg",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "primary"
		};
		setLocale(superi57, {
			name: "Tectonic Tactical Superi 57 5.7x28mm submachine gun",
			shortName: "Superi57",
			description: "This pistol-caliber carbine chambered in 5.7x28mm is designed to give impressive stopping power with a skeletonized, lightweight frame. Exceptionally adaptable, this weapon can be modified to excel in most combat scenarios."
		});
		//iso57 smg
        iso57._props.BackgroundColor = "violet";
		iso57._props.Prefab = {
			"path": "assets/iso/weapon_iso_1143x23_container.bundle",
			"rcid": ""
        };
		iso57._props.Slots = [
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "043043F150F1504300000000",
					  "043043F151F1514300000000",
					  "043A43F150F15A4300000000",
					  "043B43F150F15B4300000000",
					  "043C43F150F15C4300000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5ba264f6d4351e0034777d52",
					  "5ba2657ed4351e0035628ff2",
					  "5ba26586d4351e44f824b340",
					  "02f02faab7aab70000000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "042042F151F1510000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "047047F151F1510000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		iso57._props.Chambers = [
            {
                "_id": "5c488af32e2216398b5a9608",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5c488a752e221602b412af63",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		iso57._props.ammoCaliber = "Caliber57x28";
        iso57._props.defAmmo = "5cc80f8fe4a949033b0224a2";
		iso57._props.defMagType = "5ba264f6d4351e0034777d52";
		setLocale(iso57, {
			name: "Expedite Firearms ISO-57 FN 5.7x28mm SMG",
			shortName: "ISO-57",
			description: "An Expedite Firearms ISO-57 FN, Customized to chamber 5.7x28mm with MP7 mags"
		});
		//mp7a2fn smg
        mp7a2fn._props.BackgroundColor = "violet";
        mp7a2fn._props.Chambers = [
            {
                "_id": "5bd70322209c4d00d7167b9a",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5bd70322209c4d00d7167b8f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        mp7a2fn._props.ammoCaliber = "Caliber57x28";
        mp7a2fn._props.defAmmo = "5cc80f8fe4a949033b0224a2";
		mp7a2fn._props.defMagType = "5ba264f6d4351e0034777d52";
		setLocale(mp7a2fn, {
			name: "MP7A2-57 FN MOD 5.7x28mm SMG",
			shortName: "MP7A2-57",
			description: "The MP7A2-57 FN MOD, Customized to chamber 5.7x28mm"
		});
		//mp7mag1 mag
        mp7mag1._props.Cartridges = [
            {
                "_id": "5ba264f6d4351e0034777d54",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5ba264f6d4351e0034777d52",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							    "5cc80f53e4a949000e1ea4f8",
							    "5cc86832d7f00c000d3a6e6c",
							    "5cc86840d7f00c002412c56c",
							    "5cc80f67e4a949035e43bbba",
							    "5cc80f38e4a949001152b560",
							    "5cc80f8fe4a949033b0224a2",
							    "5cc80f79e4a949033c7343b2",
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp7mag2 mag
        mp7mag2._props.Cartridges = [
            {
                "_id": "5ba2657ed4351e0035628ff4",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5ba2657ed4351e0035628ff2",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							    "5cc80f53e4a949000e1ea4f8",
							    "5cc86832d7f00c000d3a6e6c",
							    "5cc86840d7f00c002412c56c",
							    "5cc80f67e4a949035e43bbba",
							    "5cc80f38e4a949001152b560",
							    "5cc80f8fe4a949033b0224a2",
							    "5cc80f79e4a949033c7343b2",
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp7mag3 mag
        mp7mag3._props.Cartridges = [
            {
                "_id": "5ba26586d4351e44f824b342",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5ba26586d4351e44f824b340",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							    "5cc80f53e4a949000e1ea4f8",
							    "5cc86832d7f00c000d3a6e6c",
							    "5cc86840d7f00c002412c56c",
							    "5cc80f67e4a949035e43bbba",
							    "5cc80f38e4a949001152b560",
							    "5cc80f8fe4a949033b0224a2",
							    "5cc80f79e4a949033c7343b2",
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp7mag4 mag
        mp7mag4._props.Cartridges = [
            {
                "_id": "5ba26586d4351e44f824b341",
                "_max_count": 50,
                "_name": "cartridges",
                "_parent": "5ba26586d4351e44f824b340",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							    "5cc80f53e4a949000e1ea4f8",
							    "5cc86832d7f00c000d3a6e6c",
							    "5cc86840d7f00c002412c56c",
							    "5cc80f67e4a949035e43bbba",
							    "5cc80f38e4a949001152b560",
							    "5cc80f8fe4a949033b0224a2",
							    "5cc80f79e4a949033c7343b2",
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//p90fn smg
        p90fn._props.BackgroundColor = "violet";
		p90fn._props.defMagType = "6699272a3c4fda6471005cc1";
		p90fn._props.Slots = [
			{
			  "_id": "5cc82d76e24e8d00134b4b85",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5cc82d76e24e8d00134b4b83",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "6699272a3c4fda6471005cc1",
					  "d4fa8040a5b69d46bf8819e3",
					  "5cc70093e4a949033c734312"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5cc82d76e24e8d00134b4b8d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5cc82d76e24e8d00134b4b83",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc700b9e4a949000f0f0f25",
					  "5cebec10d7f00c065703d185"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5cc837bed7f00c00117917f9",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5cc82d76e24e8d00134b4b83",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc700ede4a949033c734315",
					  "5cc70102e4a949035e43ba74",
					  "5cf7acfcd7f00c1084477cf2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5cc837cbd7f00c0012066ad2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5cc82d76e24e8d00134b4b83",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc701aae4a949000e1ea45c",
					  "5cc701d7e4a94900100ac4e7"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5cc837ded7f00c000d3a6b59",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "5cc82d76e24e8d00134b4b83",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc6ea78e4a949000e1ea3c1",
					  "5cc6ea85e4a949000e1ea3c3"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		//looty57 smg
		looty57._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.15,
		  "AimSensitivity": 0.65,
		  "AllowFeed": false,
		  "AllowJam": false,
		  "AllowMisfire": false,
		  "AllowOverheat": true,
		  "AllowSlide": false,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "violet",
		  "BaseMalfunctionChance": 0.18975,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.15,
		  "Chambers": [],
		  "CompactHandling": false,
		  "ConflictingItems": ["619b69037b9de8162902673e"],
		  "CoolFactorGun": 2.88,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_zis_ppsh41_762x25",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "SubMachineGun",
		  "Durability": 95,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 29,
		  "ExamineExperience": 8,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 2.1,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 50,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_ar",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_zis_ppsh41_762x25",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 5000,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.3,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/type64smg/weapon_type64_762x25_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 35,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Common",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.05,
		  "RecoilCategoryMultiplierHandRotation": 0.2,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.25,
			"z": 0
		  },
		  "RecoilDampingHandRotation": 0.86,
		  "RecoilForceBack": 362,
		  "RecoilForceUp": 70,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.45,
		  "RecoilReturnPathOffsetHandRotation": 0.012,
		  "RecoilReturnSpeedHandRotation": 2,
		  "RecoilStableAngleIncreaseStep": 2.9,
		  "RecoilStableIndexShot": 7,
		  "RecolDispersion": 12,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 51,
		  "RepairSpeed": 15,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": -0.1,
			"z": -0.03
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.27,
			"z": -0.08
		  },
		  "ShortName": "weapon_zis_ppsh41_762x25",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 200,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": 6,
				"y": -6,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "StartShotIndex": 1
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "AA3",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "043043C64C64043000000000",
					  "043301C64C64301000000000",
					  "043302C64C64302000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "AAF",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "02F000C64C6402F000000000",
					  "02F111C64C64111000000000",
					  "5998529a86f774647f44f421"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "AA4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "044044C64C64044000000000",
					  "044C64C64C64C64000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "AAB",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "04B04BC64C6404B000000000",
					  "04BB01C64C64B01000000000",
					  "57c44dd02459772d2e0ae249",
					  "57838c962459774a1651ec63"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "AA1",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "0410CCC64C64CCC000000000",
					  "0410FFC64C64FFF000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "AA2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619b69037b9de8162902673e",
					  "5f6341043ada5942720e2dc5",
					  "6087e663132d4d12c81fd96b",
					  "5beec8ea0db834001a6f9dbf",
					  "5649ad3f4bdc2df8348b4585",
					  "5649ade84bdc2d1b2b8b4587",
					  "59e62cc886f77440d40b52a1",
					  "5a0071d486f77404e23a12b2",
					  "57e3dba62459770f0c32322b",
					  "5cf54404d7f00c108840b2ef",
					  "5e2192a498a36665e8337386",
					  "5b30ac585acfc433000eb79c",
					  "59e6318286f77444dd62c4cc",
					  "5cf50850d7f00c056e24104c",
					  "5cf508bfd7f00c056e24104e",
					  "5947f92f86f77427344a76b1",
					  "5947fa2486f77425b47c1a9b",
					  "5c6bf4aa2e2216001219b0ae",
					  "5649ae4a4bdc2d1b2b8b4588",
					  "5998517986f7746017232f7e",
					  "623c3be0484b5003161840dc",
					  "628a664bccaab13006640e47",
					  "628c9ab845c59e5b80768a81",
					  "63f4da90f31d4a33b87bd054",
					  "648ae3e356c6310a830fc291",
					  "651580dc71a4f10aec4b6056",
					  "042042C64C64042000000000",
					  "042F02C64C64F02000000000",
					  "5947f92f86f77427344a76b1"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": -14.0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.6,
				  "CurveTimeMultiply": 1.4,
				  "CurveValueMultiply": 0.86,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.003,
				  "CurveTimeMultiply": 6,
				  "CurveValueMultiply": 0.005,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.035,
				  "CurveTimeMultiply": 0.75,
				  "CurveValueMultiply": 0.08,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "CameraRotation"
			  }
			]
		  },
		  "Weight": 1.95,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber57x28",
		  "bEffDist": 200,
		  "bFirerate": 1200,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5cc80f8fe4a949033b0224a2",
		  "defMagType": "67f4468ed11366239967ae80",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 0,
		  "weapClass": "smg",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "primary"
		};
		setLocale(looty57, {
			name: "Looty57 5.7x28mm SMG",
			shortName: "Looty57",
			description: "The Looty57 an SMG put together with what ever parts were available to chamber 5.7x28mm"
		});
		//looty57mag1 mag
        looty57mag1._props.Cartridges = [
            {
                "_id": "5ea034eb5aad6446a939737d",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5ea034eb5aad6446a939737b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5cc80f53e4a949000e1ea4f8",
								"5cc86832d7f00c000d3a6e6c",
								"5cc86840d7f00c002412c56c",
								"5cc80f67e4a949035e43bbba",
								"5cc80f38e4a949001152b560",
								"5cc80f8fe4a949033b0224a2",
								"5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(looty57mag1, {
			name: "Looty57 20-round magazine",
			shortName: "L57-20",
			description: "A 20-round Looty57 mag scrapped together to feed 5.7x28mm"
		});
		//looty57mag2 mag
        looty57mag2._props.Cartridges = [
            {
                "_id": "5ea034eb5aad6446a939737d",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5ea034eb5aad6446a939737b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5cc80f53e4a949000e1ea4f8",
								"5cc86832d7f00c000d3a6e6c",
								"5cc86840d7f00c002412c56c",
								"5cc80f67e4a949035e43bbba",
								"5cc80f38e4a949001152b560",
								"5cc80f8fe4a949033b0224a2",
								"5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(looty57mag2, {
			name: "Looty57 30-round magazine",
			shortName: "L57-30",
			description: "A 30-round Looty57 mag scrapped together to feed 5.7x28mm"
		});
		//looty57mag3 mag
		looty57mag3._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5ea034eb5aad6446a939737d",
			  "_max_count": 20,
			  "_name": "cartridges",
			  "_parent": "5ea034eb5aad6446a939737b",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 20,
		  "ConflictingItems": [],
		  "Description": "mag_ppsh_zis_std_762x25_35",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -3,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 20,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.045,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_ppsh_zis_std_762x25_35",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/type64smg/mods/magazine_type64_default",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Common",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_ppsh_zis_std_762x25_35",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.31,
		  "Width": 1,
		  "magAnimationIndex": 1
		};
		setLocale(looty57mag3, {
			name: "Looty57 40-round magazine",
			shortName: "L57-40",
			description: "A 40-round Looty57 mag scrapped together to feed 5.7x28mm"
		});
		// 4.6X30 HK////////////////////////////////////////////////////////////////////////////////
		//superi46 smg
        superi46._props.BackgroundColor = "green";
		// superimag1 mag
        superimag1._props.Cartridges = [
            {
                "_id": "5ba2657ed4351e0035628ff4",
                "_max_count": 30,
                "_name": "cartridges",
                "_parent": "5ba2657ed4351e0035628ff2",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39",
								"5cc80f53e4a949000e1ea4f8",
								"5cc86832d7f00c000d3a6e6c",
								"5cc86840d7f00c002412c56c",
								"5cc80f67e4a949035e43bbba",
								"5cc80f38e4a949001152b560",
								"5cc80f8fe4a949033b0224a2",
								"5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		// superimag2 mag
        superimag2._props.Cartridges = [
            {
                "_id": "5ba2657ed4351e0035628ff4",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5ba2657ed4351e0035628ff2",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39",
								"5cc80f53e4a949000e1ea4f8",
								"5cc86832d7f00c000d3a6e6c",
								"5cc86840d7f00c002412c56c",
								"5cc80f67e4a949035e43bbba",
								"5cc80f38e4a949001152b560",
								"5cc80f8fe4a949033b0224a2",
								"5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//iso46 smg
        iso46._props.BackgroundColor = "green";
		iso46._props.Prefab = {
			"path": "assets/iso/weapon_iso_1143x23_container.bundle",
			"rcid": ""
        };
		iso46._props.Slots = [
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "043043F150F1504300000000",
					  "043043F151F1514300000000",
					  "043A43F150F15A4300000000",
					  "043B43F150F15B4300000000",
					  "043C43F150F15C4300000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5ba264f6d4351e0034777d52",
					  "5ba2657ed4351e0035628ff2",
					  "5ba26586d4351e44f824b340",
					  "02f02faab7aab70000000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "042042F151F1510000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5c488af32e2216398b5a9608",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5c488a752e221602b412af63",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "047047F151F1510000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		];
		iso46._props.Chambers = [
            {
                "_id": "5c488af32e2216398b5a9608",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5c488a752e221602b412af63",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		iso46._props.Prefab = {
			"path": "assets/iso/weapon_iso_ng_gen2_9x19_container.bundle",
			"rcid": ""
		};
		iso46._props.ammoCaliber = "Caliber46x30";
        iso46._props.defAmmo = "5ba2678ad4351e44f824b344";
		iso46._props.defMagType = "5ba264f6d4351e0034777d52";
		setLocale(iso46, {
			name: "Expedite Firearms ISO-46 HK 4.6x30mm SMG",
			shortName: "ISO-46",
			description: "An Expedite Firearms ISO-46 HK, Customized to chamber 4.6x30mm with MP7 mags"
		});
		//mp7a1hk smg
        mp7a1hk._props.BackgroundColor = "green";
		mp7a1hk._props.defMagType = "5ba264f6d4351e0034777d52";
		//p90hk smg
        p90hk._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.25,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "green",
		  "BaseMalfunctionChance": 0.18975,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.25,
		  "Chambers": [
			{
			  "_id": "5cc82d76e24e8d00134b4b8e",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "020020AACBBA1A0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 2.88,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_hk_mp7a1_46x30",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "SubMachineGun",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 60,
		  "ExamineExperience": 8,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1.69,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 50,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_ar",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.05,
		  "MaxRepairKitDegradation": 0.045,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_hk_mp7a1_46x30",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 6500,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.3,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/p90/weapon_fn_p90_57x28_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Superrare",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.04,
		  "RecoilCategoryMultiplierHandRotation": 0.2,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.32,
			"z": -0.02
		  },
		  "RecoilDampingHandRotation": 0.85,
		  "RecoilForceBack": 243,
		  "RecoilForceUp": 54,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.45,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 1.25,
		  "RecoilStableAngleIncreaseStep": 2.4,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 15,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 226,
		  "RepairSpeed": 15,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": -0.13,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.38,
			"z": -0.11
		  },
		  "ShortName": "weapon_hk_mp7a1_46x30",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 200,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": 6,
				"y": -6,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "StartShotIndex": 1
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "5cc82d76e24e8d00134b4b85",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "020020AACBBA1A0000000000",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "6699272a3c4fda6471005cc1",
					  "d4fa8040a5b69d46bf8819e3",
					  "5cc70093e4a949033c734312"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5cc82d76e24e8d00134b4b8d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "020020AACBBA1A0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc700b9e4a949000f0f0f25",
					  "5cebec10d7f00c065703d185"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5cc837bed7f00c00117917f9",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "020020AACBBA1A0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc700ede4a949033c734315",
					  "5cc70102e4a949035e43ba74",
					  "5cf7acfcd7f00c1084477cf2"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5cc837cbd7f00c0012066ad2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "020020AACBBA1A0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc701aae4a949000e1ea45c",
					  "5cc701d7e4a94900100ac4e7"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5cc837ded7f00c000d3a6b59",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_charge",
			  "_parent": "020020AACBBA1A0000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc6ea78e4a949000e1ea3c1",
					  "5cc6ea85e4a949000e1ea3c3"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 1.5,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.4,
				  "CurveTimeMultiply": 1.4,
				  "CurveValueMultiply": 0.6,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.002,
				  "CurveTimeMultiply": 6,
				  "CurveValueMultiply": 0.003,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.06,
				  "CurveTimeMultiply": 0.75,
				  "CurveValueMultiply": 0.1,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "CameraRotation"
			  }
			]
		  },
		  "Weight": 0.7,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber46x30",
		  "bEffDist": 200,
		  "bFirerate": 900,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5ba2678ad4351e44f824b344",
		  "defMagType": "6699272a3c4fda6471005cc1",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 0,
		  "weapClass": "smg",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "primary"
		};
		p90hk.parentId = "5447b5e04bdc2d62278b4567";
		setLocale(p90hk, {
			name: "P90 HK MOD 4.6x30mm SMG",
			shortName: "P90-HK",
			description: "A P90 (HK MOD) SMG Customized to chamber 4.6x30mm"
		});
		//p90mag1 mag
        p90mag1._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "66875e5861e5e928ab6d5e38",
			  "_max_count": 25,
			  "_name": "cartridges",
			  "_parent": "6699272a3c4fda6471005cc1",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2",
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 1,
		  "CheckTimeModifier": -18,
		  "ConflictingItems": [],
		  "Description": "mag_ak_molot_rpk_drum_762x39_75",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -2,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 1,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "mag_plastic",
		  "LoadUnloadModifier": 68,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.06,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_ak_molot_rpk_drum_762x39_75",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "Attachment_Magazines/p90_magazine_ergo.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Rare",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_ak_molot_rpk_drum_762x39_75",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.49,
		  "Width": 2,
		  "magAnimationIndex": 5
		};
		setLocale(p90mag1, {
			name: "P90 25-round magazine",
			shortName: "P90-25",
			description: "A 25-round P90 Polymer Magazine"
		});
		//p90mag2 mag
        p90mag2._props.Cartridges = [
            {
                "_id": "66875e5861e5e928ab6d5e38",
                "_max_count": 35,
                "_name": "cartridges",
                "_parent": "d4fa8040a5b69d46bf8819e3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							    "5cc80f53e4a949000e1ea4f8",
							    "5cc86832d7f00c000d3a6e6c",
							    "5cc86840d7f00c002412c56c",
							    "5cc80f67e4a949035e43bbba",
							    "5cc80f38e4a949001152b560",
							    "5cc80f8fe4a949033b0224a2",
							    "5cc80f79e4a949033c7343b2",
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(p90mag2, {
			name: "P90 35-round magazine",
			shortName: "P90-35",
			description: "A 35-round P90 Polymer Magazine"
		});
		//p90mag3 mag
        p90mag3._props.Cartridges = [
            {
                "_id": "5cc70093e4a949033c734314",
                "_max_count": 50,
                "_name": "cartridges",
                "_parent": "5cc70093e4a949033c734312",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							    "5cc80f53e4a949000e1ea4f8",
							    "5cc86832d7f00c000d3a6e6c",
							    "5cc86840d7f00c002412c56c",
							    "5cc80f67e4a949035e43bbba",
							    "5cc80f38e4a949001152b560",
							    "5cc80f8fe4a949033b0224a2",
							    "5cc80f79e4a949033c7343b2",
								"5ba26812d4351e003201fef1",
								"5ba26835d4351e0035628ff5",
								"5ba2678ad4351e44f824b344",
								"5ba26844d4351e00334c9475",
								"64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//looty46 smg
        looty46._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.15,
		  "AimSensitivity": 0.65,
		  "AllowFeed": false,
		  "AllowJam": false,
		  "AllowMisfire": false,
		  "AllowOverheat": true,
		  "AllowSlide": false,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "green",
		  "BaseMalfunctionChance": 0.18975,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.15,
		  "Chambers": [],
		  "CompactHandling": false,
		  "ConflictingItems": ["619b69037b9de8162902673e"],
		  "CoolFactorGun": 2.88,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_zis_ppsh41_762x25",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "SubMachineGun",
		  "Durability": 95,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 29,
		  "ExamineExperience": 8,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 2.1,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 50,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_ar",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_zis_ppsh41_762x25",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 5000,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.3,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/type64smg/weapon_type64_762x25_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 35,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Common",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.05,
		  "RecoilCategoryMultiplierHandRotation": 0.2,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.25,
			"z": 0
		  },
		  "RecoilDampingHandRotation": 0.86,
		  "RecoilForceBack": 362,
		  "RecoilForceUp": 70,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.45,
		  "RecoilReturnPathOffsetHandRotation": 0.012,
		  "RecoilReturnSpeedHandRotation": 2,
		  "RecoilStableAngleIncreaseStep": 2.9,
		  "RecoilStableIndexShot": 7,
		  "RecolDispersion": 12,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 51,
		  "RepairSpeed": 15,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": -0.1,
			"z": -0.03
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.27,
			"z": -0.08
		  },
		  "ShortName": "weapon_zis_ppsh41_762x25",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 200,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": 6,
				"y": -6,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "StartShotIndex": 1
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "AA3",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "043043C64C64043000000000",
					  "043301C64C64301000000000",
					  "043302C64C64302000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "AAF",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "67f4468ed11366239967ae80",
					  "67f4474195c2cf6ca66af881",
					  "66992725ae08c5c29e0c4f9a"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "AA4",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "044044C64C64044000000000",
					  "044C64C64C64C64000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "AAB",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "04B04BC64C6404B000000000",
					  "04BB01C64C64B01000000000",
					  "57c44dd02459772d2e0ae249",
					  "57838c962459774a1651ec63"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "AA1",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "0410CCC64C64CCC000000000",
					  "0410FFC64C64FFF000000000"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "AA2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "022022C64C64000000000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619b69037b9de8162902673e",
					  "5f6341043ada5942720e2dc5",
					  "6087e663132d4d12c81fd96b",
					  "5beec8ea0db834001a6f9dbf",
					  "5649ad3f4bdc2df8348b4585",
					  "5649ade84bdc2d1b2b8b4587",
					  "59e62cc886f77440d40b52a1",
					  "5a0071d486f77404e23a12b2",
					  "57e3dba62459770f0c32322b",
					  "5cf54404d7f00c108840b2ef",
					  "5e2192a498a36665e8337386",
					  "5b30ac585acfc433000eb79c",
					  "59e6318286f77444dd62c4cc",
					  "5cf50850d7f00c056e24104c",
					  "5cf508bfd7f00c056e24104e",
					  "5947f92f86f77427344a76b1",
					  "5947fa2486f77425b47c1a9b",
					  "5c6bf4aa2e2216001219b0ae",
					  "5649ae4a4bdc2d1b2b8b4588",
					  "5998517986f7746017232f7e",
					  "623c3be0484b5003161840dc",
					  "628a664bccaab13006640e47",
					  "628c9ab845c59e5b80768a81",
					  "63f4da90f31d4a33b87bd054",
					  "648ae3e356c6310a830fc291",
					  "651580dc71a4f10aec4b6056",
					  "042042C64C64042000000000",
					  "042F02C64C64F02000000000",
					  "5947f92f86f77427344a76b1"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": -14.0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.6,
				  "CurveTimeMultiply": 1.4,
				  "CurveValueMultiply": 0.86,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0.003,
				  "CurveTimeMultiply": 6,
				  "CurveValueMultiply": 0.005,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.035,
				  "CurveTimeMultiply": 0.75,
				  "CurveValueMultiply": 0.08,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "CameraRotation"
			  }
			]
		  },
		  "Weight": 1.95,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber46x30",
		  "bEffDist": 200,
		  "bFirerate": 1200,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5ba2678ad4351e44f824b344",
		  "defMagType": "67f4468ed11366239967ae80",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 0,
		  "weapClass": "smg",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "primary"
		};
		looty46.parentId = "5447b5f14bdc2d61278b4567";
		setLocale(looty46, {
			name: "Looty46 4.6x30mm SMG",
			shortName: "Looty46",
			description: "The Looty46 an SMG put together with what ever parts were available to chamber 4.6x30mm"
		});
		//looty46mag1 mag
		looty46mag1._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5ea034eb5aad6446a939737d",
			  "_max_count": 20,
			  "_name": "cartridges",
			  "_parent": "5ea034eb5aad6446a939737b",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 20,
		  "ConflictingItems": [],
		  "Description": "mag_ppsh_zis_std_762x25_35",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -3,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 20,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.045,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_ppsh_zis_std_762x25_35",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/type64smg/mods/magazine_type64_default",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Common",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_ppsh_zis_std_762x25_35",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.31,
		  "Width": 1,
		  "magAnimationIndex": 1
		};
		setLocale(looty46mag1, {
			name: "Looty46 20-round magazine",
			shortName: "L46-20",
			description: "A 20-round Looty46 mag scrapped together to feed 4.6x30mm"
		});
		//looty46mag2 mag
		looty46mag2._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5ea034eb5aad6446a939737d",
			  "_max_count": 30,
			  "_name": "cartridges",
			  "_parent": "5ea034eb5aad6446a939737b",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 20,
		  "ConflictingItems": [],
		  "Description": "mag_ppsh_zis_std_762x25_35",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -3,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 20,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.045,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_ppsh_zis_std_762x25_35",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/type64smg/mods/magazine_type64_default",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Common",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_ppsh_zis_std_762x25_35",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.31,
		  "Width": 1,
		  "magAnimationIndex": 1
		};
		setLocale(looty46mag2, {
			name: "Looty46 30-round magazine",
			shortName: "L46-30",
			description: "A 30-round Looty46 mag scrapped together to feed 4.6x30mm"
		});
		//looty46mag3 mag
		looty46mag3._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": true,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5ea034eb5aad6446a939737d",
			  "_max_count": 40,
			  "_name": "cartridges",
			  "_parent": "5ea034eb5aad6446a939737b",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [],
		  "Description": "mag_ppsh_zis_std_762x25_35",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -3,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 1,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 2,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "mag_plastic",
		  "LoadUnloadModifier": -5,
		  "LootExperience": 10,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.045,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_ppsh_zis_std_762x25_35",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/type64smg/mods/magazine_type64_poly",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": true,
		  "RarityPvE": "Common",
		  "Recoil": 0,
		  "ReloadMagType": "ExternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_ppsh_zis_std_762x25_35",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.2,
		  "Width": 1,
		  "magAnimationIndex": 1
		};
		setLocale(looty46mag3, {
			name: "Looty46 40-round magazine",
			shortName: "L46-40",
			description: "A 40-round Looty46 mag scrapped together to feed 4.6x30mm"
		});
		//////////SHOTGUNS'S--------------------------------------------------------------------------------------------
		// 12g
		//mts12 shogun
        mts12._props.BackgroundColor = "blue";
		//m870 shogun
        m870._props.BackgroundColor = "blue";
		//benelli shogun
        benelli._props.BackgroundColor = "blue";
		//mp153 shogun
        mp153._props.BackgroundColor = "blue";
		mp153._props.Slots = [
        {
			  "_id": "56deec06d2720bec348b4567",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "56dee2bdd2720bc8328b4567",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "588200af24597742fa221dfb",
					  "588200c224597743990da9ed",
					  "588200cf2459774414733d55",
					  "56deec93d2720bec348b4568"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "56deef95d2720b4c698b4584",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "56dee2bdd2720bc8328b4567",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "56deed6ed2720b4c698b4583"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "56deefc4d2720bb1328b4568",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "56dee2bdd2720bc8328b4567",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "5882163e24597758206fee8c",
					  "5882163824597757561aa922",
					  "5882163224597757561aa920"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "56def02cd2720bec348b4569",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "56dee2bdd2720bc8328b4567",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5bfe7fb30db8340018089fed",
					  "56083a334bdc2dc8488b4571",
					  "56083be64bdc2d20478b456f",
					  "56083cba4bdc2de22e8b456f"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "56f2a14dd2720bc7308b45a2",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "56dee2bdd2720bc8328b4567",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d48a634bdc2d8b2f8b456a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "58172a6d24597714a658fe64",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "56dee2bdd2720bc8328b4567",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d48ebc4bdc2d8c2f8b456c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		],
		//saiga12 shogun
        saiga12._props.BackgroundColor = "blue";
		//aa12 shogun
        aa12._props.BackgroundColor = "blue";
		// 20g
		//saiga20mag1 mag
        saiga20mag1._props.Cartridges = [
            {
                "_id": "57616b2e2459773cae04eae4",
                "_max_count": 5,
                "_name": "cartridges",
                "_parent": "57616a9e2459773c7a400234",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8",
							  "560d5e524bdc2d25448b4571",
							  "5d6e6772a4b936088465b17c",
							  "5d6e67fba4b9361bc73bc779",
							  "5d6e6806a4b936088465b17e",
							  "5d6e68dea4b9361bcc29e659",
							  "5d6e6911a4b9361bd5780d52",
							  "5c0d591486f7744c505b416f",
							  "58820d1224597753c90aeb13",
							  "5d6e68c4a4b9361b93413f79",
							  "5d6e68a8a4b9360b6c0d54e2",
							  "5d6e68e6a4b9361c140bcfe0",
							  "5d6e6869a4b9361c140bcfde",
							  "5d6e68b3a4b9361bca7e50b5",
							  "5d6e6891a4b9361bd473feea",
							  "5d6e689ca4b9361bc8618956",
							  "5d6e68d1a4b93622fe60e845",
							  "64b8ee384b75259c590fa89b"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga20mag2 mag
        saiga20mag2._props.Cartridges = [
            {
                "_id": "5a966f51a2750c00156aacf8",
                "_max_count": 10,
                "_name": "cartridges",
                "_parent": "5a966f51a2750c00156aacf6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8",
							  "560d5e524bdc2d25448b4571",
							  "5d6e6772a4b936088465b17c",
							  "5d6e67fba4b9361bc73bc779",
							  "5d6e6806a4b936088465b17e",
							  "5d6e68dea4b9361bcc29e659",
							  "5d6e6911a4b9361bd5780d52",
							  "5c0d591486f7744c505b416f",
							  "58820d1224597753c90aeb13",
							  "5d6e68c4a4b9361b93413f79",
							  "5d6e68a8a4b9360b6c0d54e2",
							  "5d6e68e6a4b9361c140bcfe0",
							  "5d6e6869a4b9361c140bcfde",
							  "5d6e68b3a4b9361bca7e50b5",
							  "5d6e6891a4b9361bd473feea",
							  "5d6e689ca4b9361bc8618956",
							  "5d6e68d1a4b93622fe60e845",
							  "64b8ee384b75259c590fa89b"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga20mag3 mag
		saiga20mag3._props.Cartridges = [
            {
                "_id": "5cf8f3b1d7f00c00217872f1",
                "_max_count": 15,
                "_name": "cartridges",
                "_parent": "5cf8f3b0d7f00c00217872ef",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8",
							  "560d5e524bdc2d25448b4571",
							  "5d6e6772a4b936088465b17c",
							  "5d6e67fba4b9361bc73bc779",
							  "5d6e6806a4b936088465b17e",
							  "5d6e68dea4b9361bcc29e659",
							  "5d6e6911a4b9361bd5780d52",
							  "5c0d591486f7744c505b416f",
							  "58820d1224597753c90aeb13",
							  "5d6e68c4a4b9361b93413f79",
							  "5d6e68a8a4b9360b6c0d54e2",
							  "5d6e68e6a4b9361c140bcfe0",
							  "5d6e6869a4b9361c140bcfde",
							  "5d6e68b3a4b9361bca7e50b5",
							  "5d6e6891a4b9361bd473feea",
							  "5d6e689ca4b9361bc8618956",
							  "5d6e68d1a4b93622fe60e845",
							  "64b8ee384b75259c590fa89b"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga20mag4 mag
        saiga20mag4._props.Cartridges = [
            {
                "_id": "674fe8f6f34d761ab8020cca",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "674fe8f6f34d761ab8020cc8",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8",
							  "560d5e524bdc2d25448b4571",
							  "5d6e6772a4b936088465b17c",
							  "5d6e67fba4b9361bc73bc779",
							  "5d6e6806a4b936088465b17e",
							  "5d6e68dea4b9361bcc29e659",
							  "5d6e6911a4b9361bd5780d52",
							  "5c0d591486f7744c505b416f",
							  "58820d1224597753c90aeb13",
							  "5d6e68c4a4b9361b93413f79",
							  "5d6e68a8a4b9360b6c0d54e2",
							  "5d6e68e6a4b9361c140bcfe0",
							  "5d6e6869a4b9361c140bcfde",
							  "5d6e68b3a4b9361bca7e50b5",
							  "5d6e6891a4b9361bd473feea",
							  "5d6e689ca4b9361bc8618956",
							  "5d6e68d1a4b93622fe60e845",
							  "64b8ee384b75259c590fa89b"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//saiga20 shogun
        saiga20._props.BackgroundColor = "green";
        saiga20._props.Chambers = [
            {
                "_id": "674fe9a75e51f1c47c04ec2f",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "674fe9a75e51f1c47c04ec23",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        saiga20._props.ammoCaliber = "Caliber20g";
		saiga20._props.weapFireType = [
			"single"
		];
        saiga20._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		setLocale(saiga20, {
			name: "Saiga-20 semi-auto 15.6x70mm (20 gauge)",
			shortName: "Saiga-20",
			description: "The Saiga-20 semi-auto shotgun chambered in 15.6x70mm (20 gauge)"
		});
		//jak12mag1 mag
        jak12mag1._props.Cartridges = [
            {
                "_id": "57616b2e2459773cae04eae4",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "57616a9e2459773c7a400234",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(jak12mag3, {
			name: "Jak-20 8-round magazine 15.6x70mm (20 gauge)",
			shortName: "Jak-8",
			description: "The Jak-20 8-round magazine in 15.6x70mm (20 gauge)"
		});
		//jak12mag2 mag
        jak12mag2._props.Cartridges = [
            {
                "_id": "5cf8f3b1d7f00c00217872f1",
                "_max_count": 15,
                "_name": "cartridges",
                "_parent": "5cf8f3b0d7f00c00217872ef",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(jak12mag3, {
			name: "Jak-20 15-round Drum magazine 15.6x70mm (20 gauge)",
			shortName: "Jak-15",
			description: "The Jak-20 15-round Drum magazine in 15.6x70mm (20 gauge)"
		});
		//jak12mag3 mag
        jak12mag3._props.Cartridges = [
            {
                "_id": "5cf8f3b1d7f00c00217872f1",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5cf8f3b0d7f00c00217872ef",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(jak12mag3, {
			name: "Jak-20 20-round Drum magazine 15.6x70mm (20 gauge)",
			shortName: "Jak-20",
			description: "The Jak-20 20-round Drum magazine in 15.6x70mm (20 gauge)"
		});
		//jak12 shogun
        jak12._props.BackgroundColor = "green";
        jak12._props.Chambers = [
            {
                "_id": "674fe9a75e51f1c47c04ec2f",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "674fe9a75e51f1c47c04ec23",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        jak12._props.ammoCaliber = "Caliber20g";
        jak12._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		setLocale(jak12, {
			name: "Jak-20g full-auto 15.6x70mm (20 gauge)",
			shortName: "Jak-20g",
			description: "The Jak-20g full-auto shotgun chambered in 15.6x70mm (20 gauge)"
		});
		//mp155mag1 mag
        mp155mag1._props.Cartridges = [
            {
                "_id": "6076c87f232e5a31c233d510",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "6076c87f232e5a31c233d50e",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp155mag2 mag
        mp155mag2._props.Cartridges = [
            {
                "_id": "574880d12459771f661283c5",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "56deeefcd2720bc8328b4568",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp133 shogun
        mp155._props.BackgroundColor = "green";
        mp155._props.Chambers = [
            {
                "_id": "606dae0ab0e443224b421bbf",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "606dae0ab0e443224b421bb7",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        mp155._props.Slots = [
            {
			  "_id": "606dae0ab0e443224b421bb9",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "606dae0ab0e443224b421bb7",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "6076c1b9f2cb2e02a42acedc"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "606dae0ab0e443224b421bba",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "606dae0ab0e443224b421bb7",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "607d5aa50494a626335e12ed",
					  "606ee5c81246154cad35d65e"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "606dae0ab0e443224b421bbb",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "606dae0ab0e443224b421bb7",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "6076c87f232e5a31c233d50e",
					  "56deeefcd2720bc8328b4568"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "606dae0ab0e443224b421bbc",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "606dae0ab0e443224b421bb7",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "607d5a891246154cad35d6aa",
					  "606eef46232e5a31c233d500"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "606dae0ab0e443224b421bbd",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "606dae0ab0e443224b421bb7",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d48a634bdc2d8b2f8b456a",
					  "60785ce5132d4d12c81fd918"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		],
        mp155._props.ammoCaliber = "Caliber20g";
        mp155._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		setLocale(mp155, {
			name: "MP-155 semi-auto 15.6x70mm (20 gauge)",
			shortName: "MP-155",
			description: "The MP-155 semi-auto shotgun chambered in 15.6x70mm (20 gauge)"
		});
		//auto5mag1 mag
        auto5mag1._props.Cartridges = [
            {
                "_id": "574880be2459771f624a51e3",
                "_max_count": 4,
                "_name": "cartridges",
                "_parent": "56deee15d2720bee328b4567",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//auto5mag2 mag
        auto5mag2._props.Cartridges = [
            {
                "_id": "5882163e24597758206fee8d",
                "_max_count": 5,
                "_name": "cartridges",
                "_parent": "5882163e24597758206fee8c",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//auto5mag3 mag
        auto5mag3._props.Cartridges = [
            {
                "_id": "5882163824597757561aa923",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "5882163824597757561aa922",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//auto5 shogun
        auto5._props.BackgroundColor = "green";
        auto5._props.Chambers = [
            {
                "_id": "56deebd7d2720bbd328b4567",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "56dee2bdd2720bc8328b4567",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        auto5._props.ammoCaliber = "Caliber20g";
        auto5._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		setLocale(auto5, {
			name: "Browning Auto-20 15.6x70mm (20 gauge)",
			shortName: "Auto-20",
			description: "The Browning Auto-20 semi-Auto shotgun chambered in 15.6x70mm (20 gauge)"
		});
		//mossberg shogun
        mossberg._props.BackgroundColor = "green";
        mossberg._props.Chambers = [
            {
                "_id": "5e870397991fd70db46995cf",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5e870397991fd70db46995c8",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        mossberg._props.ammoCaliber = "Caliber20g";
        mossberg._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		setLocale(mossberg, {
			name: "Mossberg 590 15.6x70mm (20 gauge)",
			shortName: "Mb.590",
			description: "The Mossberg 500 pump-action shotgun chambered in 15.6x70mm (20 gauge)"
		});
		//mossbergmag mag
        mossbergmag._props.Cartridges = [
            {
                "_id": "5e87080c81c4ed43e83cefdc",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "5e87080c81c4ed43e83cefda",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp133mag1 mag
        mp133mag1._props.Cartridges = [
            {
                "_id": "574880be2459771f624a51e3",
                "_max_count": 4,
                "_name": "cartridges",
                "_parent": "56deee15d2720bee328b4567",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp133mag2 mag
        mp133mag2._props.Cartridges = [
            {
                "_id": "57487c4f2459771f6f1cac31",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "55d484b44bdc2d1d4e8b456d",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp133mag3 mag
        mp133mag3._props.Cartridges = [
            {
                "_id": "57487c642459771f661283c2",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "55d485804bdc2d8c2f8b456b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//mp133 shogun
        mp133._props.BackgroundColor = "green";
        mp133._props.Chambers = [
            {
                "_id": "56eaa97bd2720bf2698b4574",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "54491c4f4bdc2db1078b4568",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        mp133._props.Slots = [
            {
			  "_id": "560d19c44bdc2de22e8b457a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "54491c4f4bdc2db1078b4568",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d4491a4bdc2d882f8b456e",
					  "560835c74bdc2dc8488b456f",
					  "560836484bdc2d20478b456e",
					  "560836b64bdc2d57468b4567",
					  "55d448594bdc2d8c2f8b4569",
					  "55d449444bdc2d962f8b456d",
					  "560836fb4bdc2d773f8b4569",
					  "560837154bdc2da74d8b4568",
					  "5608373c4bdc2dc8488b4570",
					  "560837544bdc2de22e8b456e",
					  "560837824bdc2d57468b4568",
					  "5608379a4bdc2d26448b4569"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "560d1a214bdc2da74d8b4570",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_handguard",
			  "_parent": "54491c4f4bdc2db1078b4568",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d45f484bdc2d972f8b456d",
					  "55d45d3f4bdc2d972f8b456c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "560d1bc94bdc2de22e8b457b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "54491c4f4bdc2db1078b4568",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "56deee15d2720bee328b4567",
					  "55d484b44bdc2d1d4e8b456d",
					  "55d485804bdc2d8c2f8b456b"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "560d1d074bdc2d26448b4574",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "54491c4f4bdc2db1078b4568",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5bfe7fb30db8340018089fed",
					  "56083a334bdc2dc8488b4571",
					  "56083be64bdc2d20478b456f",
					  "56083cba4bdc2de22e8b456f"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "560d1e974bdc2d20478b457b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_001",
			  "_parent": "54491c4f4bdc2db1078b4568",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d48a634bdc2d8b2f8b456a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5792111024597773c72397b5",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "54491c4f4bdc2db1078b4568",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "55d48ebc4bdc2d8c2f8b456c"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
        mp133._props.ammoCaliber = "Caliber20g";
        mp133._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		setLocale(mp133, {
			name: "MP-133 15.6x70mm (20 gauge)",
			shortName: "MP-133",
			description: "The MP-133 pump-action shotgun chambered in 15.6x70mm (20 gauge)"
		});
		//toz pistol
        toz._props.BackgroundColor = "green";
		//serbumag mag
        serbumag._props.Cartridges = [
            {
                "_id": "683223db2265ecbefc6bff33",
                "_max_count": 3,
                "_name": "cartridges",
                "_parent": "683222ec8d737be9715552a9",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5a38ebd9c4a282000d722a5b",
							  "5d6e695fa4b936359b35d852",
							  "5d6e69b9a4b9361bc8618958",
							  "5d6e69c7a4b9360b6c0d54e4",
							  "5d6e6a5fa4b93614ec501745",
							  "5d6e6a53a4b9361bd473feec",
							  "5d6e6a42a4b9364f07165f52",
							  "5d6e6a05a4b93618084f58d0",
							  "6601380580e77cfd080e3418",
							  "660137d8481cc6907a0c5cda",
							  "660137ef76c1b56143052be8"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//serbu pistol
        serbu._props.BackgroundColor = "green";
		serbu._props.Chambers = [
				{
				  "_id": "5a7828548dc32e5a9c28b51d",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon",
				  "_parent": "5a7828548dc32e5a9c28b516",
				  "_props": {
					"filters": [
					  {
						"Filter": [
						  "5a38ebd9c4a282000d722a5b",
						  "5d6e695fa4b936359b35d852",
						  "5d6e69b9a4b9361bc8618958",
						  "5d6e69c7a4b9360b6c0d54e4",
						  "5d6e6a5fa4b93614ec501745",
						  "5d6e6a53a4b9361bd473feec",
						  "5d6e6a42a4b9364f07165f52",
						  "5d6e6a05a4b93618084f58d0",
						  "6601380580e77cfd080e3418",
						  "660137d8481cc6907a0c5cda",
						  "660137ef76c1b56143052be8"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				}
			];
		serbu._props.defAmmo = "5a38ebd9c4a282000d722a5b";
		serbu._props.ammoCaliber = "Caliber20g";
		setLocale(serbu, {
			name: "serbu-20 15.6x70mm (20 gauge)",
			shortName: "serbu-20",
			description: "The serbu-20 breacher, a super shorty pump-action shotgun in 15.6x70mm (20 gauge)"
		});
		//ksg12mag mag
        ksg12mag._props.Cartridges = [
            {
                "_id": "66515612ca5e57294f5e3527",
                "_max_count": 7,
                "_name": "cartridges",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5e85aa1a988a8701445df1f5",
							  "5e85aac65505fa48730d8af2",
							  "5e85a9a6eacf8c039e4e2ac1",
							  "5f647f31b6238e5dd066e196",
							  "5e85a9f4add9fe03027d9bf1",
							  "5f647fd3f6e4ab66c82faed6"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//ksg12 pistol
        ksg12._props.BackgroundColor = "orange";
		ksg12._props.Chambers = [
				{
				  "_id": "5a7828548dc32e5a9c28b51d",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon",
				  "_parent": "5a7828548dc32e5a9c28b516",
				  "_props": {
					"filters": [
					  {
						"Filter": [
                          "5e85aa1a988a8701445df1f5",
						  "5e85aac65505fa48730d8af2",
						  "5e85a9a6eacf8c039e4e2ac1",
						  "5f647f31b6238e5dd066e196",
						  "5e85a9f4add9fe03027d9bf1",
						  "5f647fd3f6e4ab66c82faed6"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				}
			];
		ksg12._props.defAmmo = "5e85a9a6eacf8c039e4e2ac1";
		ksg12._props.ammoCaliber = "Caliber23x75";
		setLocale(ksg12, {
			name: "KSG-23 23x73mm (6 gauge)",
			shortName: "KSG-23",
			description: "The Doomer Shotgun. 6-round cylinder fed by 23x73mm (6 gauge)"
		});
		//strikermag mag
        strikermag._props.Cartridges = [
            {
                "_id": "5a7882dcc5856700177af663",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "668c68b1e0d0f96066595fa2",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
							  "5e85aa1a988a8701445df1f5",
							  "5e85aac65505fa48730d8af2",
							  "5e85a9a6eacf8c039e4e2ac1",
							  "5f647f31b6238e5dd066e196",
							  "5e85a9f4add9fe03027d9bf1",
							  "5f647fd3f6e4ab66c82faed6"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//striker pistol
        striker._props.BackgroundColor = "orange";
		striker._props.Chambers = [
				{
				  "_id": "5a7828548dc32e5a9c28b51d",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon",
				  "_parent": "5a7828548dc32e5a9c28b516",
				  "_props": {
					"filters": [
					  {
						"Filter": [
                          "5e85aa1a988a8701445df1f5",
						  "5e85aac65505fa48730d8af2",
						  "5e85a9a6eacf8c039e4e2ac1",
						  "5f647f31b6238e5dd066e196",
						  "5e85a9f4add9fe03027d9bf1",
						  "5f647fd3f6e4ab66c82faed6"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				}
			];
		striker._props.defAmmo = "5e85a9a6eacf8c039e4e2ac1";
		striker._props.ammoCaliber = "Caliber23x75";
		setLocale(striker, {
			name: "Striker-23 23x73mm (6 gauge)",
			shortName: "Striker-23",
			description: "A Street Sweeper. 6-round cylinder fed by 23x73mm (6 gauge)"
		});
		//ks23 pistol
        ks23._props.BackgroundColor = "orange";
		//mp43 pistol
        mp43._props.BackgroundColor = "orange";
		mp43._props.Chambers = [
				{
				  "_id": "56eaa954d2720b7c698b4571",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon_000",
				  "_parent": "5580223e4bdc2d1c128b457f",
				  "_props": {
					"filters": [
					  {
						"Filter": [
                          "5e85aa1a988a8701445df1f5",
						  "5e85aac65505fa48730d8af2",
						  "5e85a9a6eacf8c039e4e2ac1",
						  "5f647f31b6238e5dd066e196",
						  "5e85a9f4add9fe03027d9bf1",
						  "5f647fd3f6e4ab66c82faed6"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				},
				{
				  "_id": "56eaa95ed2720b69698b456e",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon_001",
				  "_parent": "5580223e4bdc2d1c128b457f",
				  "_props": {
					"filters": [
					  {
						"Filter": [
                          "5e85aa1a988a8701445df1f5",
						  "5e85aac65505fa48730d8af2",
						  "5e85a9a6eacf8c039e4e2ac1",
						  "5f647f31b6238e5dd066e196",
						  "5e85a9f4add9fe03027d9bf1",
						  "5f647fd3f6e4ab66c82faed6"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				}
			];
		mp43._props.defAmmo = "5e85a9a6eacf8c039e4e2ac1";
		mp43._props.ammoCaliber = "Caliber23x75";
		setLocale(mp43, {
			name: "MP-23 23x73mm (6 gauge)",
			shortName: "MP-23",
			description: "A hunters dream. The classic double barrel break-action fed with 23x73mm (6 gauge)"
		});
		//zid pistol
        zid._props.BackgroundColor = "orange";
		zid._props.Chambers = [
			{
			  "_id": "620109578d82e67e7911abfb",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "66ffa9b66e19cc902401c5e8",
			  "_props": {
				"filters": [
				  {
					"Filter": [
                          "5e85aa1a988a8701445df1f5",
						  "5e85aac65505fa48730d8af2",
						  "5e85a9a6eacf8c039e4e2ac1",
						  "5f647f31b6238e5dd066e196",
						  "5e85a9f4add9fe03027d9bf1",
						  "5f647fd3f6e4ab66c82faed6"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		];
		zid._props.Prefab = {
			"path": "assets/content/weapons/sp81/weapon_zid_sp81_26x75_container.bundle",
			"rcid": ""
		};
		zid._props.defAmmo = "5e85a9a6eacf8c039e4e2ac1";
		zid._props.ammoCaliber = "Caliber23x75";
		zid._props.Slots = [];
		zid._props.ReloadMode = "OnlyBarrel";
		zid._props.weapUseType = "secondary";
		zid._props.Height = 1;
		zid._props.Width = 2;
        zid._props.ShotgunDispersion = 2;
		zid._props.shotgunDispersion = 5;
		zid._props.weapClass = "shotgun";
		setLocale(zid, {
			name: "Zid-23 break-action shotgun 23x75mm",
			shortName: "         Zid-23",
			description: "The ziddy23 break action shotgun 1-shot Boom-Stick chambered in 23x75mm"
		});
		//sawed12 pistol
        sawed12._props.BackgroundColor = "blue";
		sawed12._props.Chambers = [
				{
				  "_id": "64748cb8de82c85eaf0a273d",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon_000",
				  "_parent": "64748cb8de82c85eaf0a273a",
				  "_props": {
					"filters": [
					  {
						"Filter": [
						  "560d5e524bdc2d25448b4571",
						  "5d6e6772a4b936088465b17c",
						  "5d6e67fba4b9361bc73bc779",
						  "5d6e6806a4b936088465b17e",
						  "5d6e68dea4b9361bcc29e659",
						  "5d6e6911a4b9361bd5780d52",
						  "5c0d591486f7744c505b416f",
						  "58820d1224597753c90aeb13",
						  "5d6e68c4a4b9361b93413f79",
						  "5d6e68a8a4b9360b6c0d54e2",
						  "5d6e68e6a4b9361c140bcfe0",
						  "5d6e6869a4b9361c140bcfde",
						  "5d6e68b3a4b9361bca7e50b5",
						  "5d6e6891a4b9361bd473feea",
						  "5d6e689ca4b9361bc8618956",
						  "5d6e68d1a4b93622fe60e845",
						  "64b8ee384b75259c590fa89b"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				},
				{
				  "_id": "64748cb8de82c85eaf0a273e",
				  "_mergeSlotWithChildren": false,
				  "_name": "patron_in_weapon_001",
				  "_parent": "64748cb8de82c85eaf0a273a",
				  "_props": {
					"filters": [
					  {
						"Filter": [
						  "560d5e524bdc2d25448b4571",
						  "5d6e6772a4b936088465b17c",
						  "5d6e67fba4b9361bc73bc779",
						  "5d6e6806a4b936088465b17e",
						  "5d6e68dea4b9361bcc29e659",
						  "5d6e6911a4b9361bd5780d52",
						  "5c0d591486f7744c505b416f",
						  "58820d1224597753c90aeb13",
						  "5d6e68c4a4b9361b93413f79",
						  "5d6e68a8a4b9360b6c0d54e2",
						  "5d6e68e6a4b9361c140bcfe0",
						  "5d6e6869a4b9361c140bcfde",
						  "5d6e68b3a4b9361bca7e50b5",
						  "5d6e6891a4b9361bd473feea",
						  "5d6e689ca4b9361bc8618956",
						  "5d6e68d1a4b93622fe60e845",
						  "64b8ee384b75259c590fa89b"
						]
					  }
					]
				  },
				  "_proto": "55d4af244bdc2d962f8b4571",
				  "_required": false
				}
			];
		sawed12._props.defAmmo = "5d6e695fa4b936359b35d852";
        //rev20 pistol
        rev20._props.BackgroundColor = "green";
        rev20._props.ammoCaliber = "Caliber20g";
        rev20._props.defAmmo = "5a38ebd9c4a282000d722a5b";
        rev20._props.ShotgunDispersion = 2;
		rev20._props.shotgunDispersion = 16;
		rev20._props.weapClass = "shotgun";
		rev20._props.weapFireType = [
            "single"
        ];
        setLocale(rev20, {
			name: "REVOLVER 12.7x33mm (.50AE)",
			shortName: "Rev.20",
			description: "A shotgun revolver chambered in 20/70"
		});
        //rev20mag mag
		setLocale(rev20mag, {
			name: "Cylinder 5-round 20/70",
			shortName: "Cyl.20",
			description: "A 5-round cylinder chambered for 20/70."
		});
        rev20mag._props.Cartridges = [
            {
                "_id": "633ec6ee025b096d320a3b1c",
                "_max_count": 5,
                "_name": "cartridges",
                "_parent": "633ec6ee025b096d320a3b15",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a38ebd9c4a282000d722a5b",
                                "5d6e695fa4b936359b35d852",
                                "5d6e69b9a4b9361bc8618958",
                                "5d6e69c7a4b9360b6c0d54e4",
                                "5d6e6a5fa4b93614ec501745",
                                "5d6e6a53a4b9361bd473feec",
                                "5d6e6a42a4b9364f07165f52",
                                "5d6e6a05a4b93618084f58d0"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        rev20mag._props.Slots = [
            {
                "_id": "633ec6ee025b096d320a3b16",
                "_mergeSlotWithChildren": false,
                "_name": "camora_000",
                "_parent": "633ec6ee025b096d320a3b15",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a38ebd9c4a282000d722a5b",
                                "5d6e695fa4b936359b35d852",
                                "5d6e69b9a4b9361bc8618958",
                                "5d6e69c7a4b9360b6c0d54e4",
                                "5d6e6a5fa4b93614ec501745",
                                "5d6e6a53a4b9361bd473feec",
                                "5d6e6a42a4b9364f07165f52",
                                "5d6e6a05a4b93618084f58d0"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "633ec6ee025b096d320a3b17",
                "_mergeSlotWithChildren": false,
                "_name": "camora_001",
                "_parent": "633ec6ee025b096d320a3b15",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a38ebd9c4a282000d722a5b",
                                "5d6e695fa4b936359b35d852",
                                "5d6e69b9a4b9361bc8618958",
                                "5d6e69c7a4b9360b6c0d54e4",
                                "5d6e6a5fa4b93614ec501745",
                                "5d6e6a53a4b9361bd473feec",
                                "5d6e6a42a4b9364f07165f52",
                                "5d6e6a05a4b93618084f58d0"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "633ec6ee025b096d320a3b18",
                "_mergeSlotWithChildren": false,
                "_name": "camora_002",
                "_parent": "633ec6ee025b096d320a3b15",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a38ebd9c4a282000d722a5b",
                                "5d6e695fa4b936359b35d852",
                                "5d6e69b9a4b9361bc8618958",
                                "5d6e69c7a4b9360b6c0d54e4",
                                "5d6e6a5fa4b93614ec501745",
                                "5d6e6a53a4b9361bd473feec",
                                "5d6e6a42a4b9364f07165f52",
                                "5d6e6a05a4b93618084f58d0"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "633ec6ee025b096d320a3b19",
                "_mergeSlotWithChildren": false,
                "_name": "camora_003",
                "_parent": "633ec6ee025b096d320a3b15",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a38ebd9c4a282000d722a5b",
                                "5d6e695fa4b936359b35d852",
                                "5d6e69b9a4b9361bc8618958",
                                "5d6e69c7a4b9360b6c0d54e4",
                                "5d6e6a5fa4b93614ec501745",
                                "5d6e6a53a4b9361bd473feec",
                                "5d6e6a42a4b9364f07165f52",
                                "5d6e6a05a4b93618084f58d0"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "633ec6ee025b096d320a3b1a",
                "_mergeSlotWithChildren": false,
                "_name": "camora_004",
                "_parent": "633ec6ee025b096d320a3b15",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a38ebd9c4a282000d722a5b",
                                "5d6e695fa4b936359b35d852",
                                "5d6e69b9a4b9361bc8618958",
                                "5d6e69c7a4b9360b6c0d54e4",
                                "5d6e6a5fa4b93614ec501745",
                                "5d6e6a53a4b9361bd473feec",
                                "5d6e6a42a4b9364f07165f52",
                                "5d6e6a05a4b93618084f58d0"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		//pistolbolt mosin
        pistolbolt._parent = "5447b5cf4bdc2d65278b4567";
        pistolbolt._props.BackgroundColor = "black";
        pistolbolt._props.Chambers = [
            {
                "_id": "5ae08f0a5acfc408fb1398a9",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5ae08f0a5acfc408fb1398a1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "59e655cb86f77411dc52a77b",
                                "59e6542b86f77411dc52a77a",
                                "59e6658b86f77411d949b250",
                                "5f0596629e22f464da6bbdd9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        pistolbolt._props.Slots = [
            {
                "_id": "5ae08f0a5acfc408fb1398a3",
                "_mergeSlotWithChildren": false,
                "_name": "mod_magazine",
                "_parent": "5ae08f0a5acfc408fb1398a1",
                "_props": {
                    "filters": [
                        {
                            "AnimationIndex": 0,
                            "Filter": [
                                "66015dc4aaad2f54cb04c56a"
                            ]
                        }
                    ]
                },
                "_proto": "55d30c394bdc2dae468b4577",
                "_required": false
            },
            {
                "_id": "5ae09d425acfc400185c2d1a",
                "_mergeSlotWithChildren": false,
                "_name": "mod_stock",
                "_parent": "5ae08f0a5acfc408fb1398a1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5bfd36290db834001966869a",
                                "5bfd36ad0db834001c38ef66"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5ae09ed25acfc4001669f722",
                "_mergeSlotWithChildren": false,
                "_name": "mod_barrel",
                "_parent": "5ae08f0a5acfc408fb1398a1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5bfd4cd60db834001c38f095"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5b3f7e0d5acfc4704b4a1deb",
                "_mergeSlotWithChildren": false,
                "_name": "mod_mount",
                "_parent": "5ae08f0a5acfc408fb1398a1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5b3f7bf05acfc433000ecf6b"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            }
        ];
        pistolbolt._props.ammoCaliber = "Caliber366TKM";
        pistolbolt._props.defAmmo = "59e655cb86f77411dc52a77b";
        pistolbolt._props.weapUseType = "pistol";
		pistolbolt._props.Prefab = {
			"path": "assets/content/weapons/mosin/weapon_izhmash_mosin_rifle_762x54_container.bundle",
			"rcid": ""
        };
		setLocale(pistolbolt, {
			name: "Mosin 366TKM bolt-action pistol (9.5x39mm)",
			shortName: "Mosin-366",
			description: "A Mosin 366TKM bolt-action pistol chambered in 366 TKM (9.5x39mm)"
		});
		//pistolboltmag mag
        pistolboltmag._props = {
		  "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": false,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "5ae0973a5acfc4001562206e",
			  "_max_count": 5,
			  "_name": "cartridges",
			  "_parent": "66015dc4aaad2f54cb04c56a",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"59e655cb86f77411dc52a77b",
						"59e6542b86f77411dc52a77a",
						"59e6658b86f77411d949b250",
						"5f0596629e22f464da6bbdd9"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [
			"5bae13bad4351e00320204af"
		  ],
		  "Description": "mag_mosin_izhmash_mosin_std_762x54_4",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -1,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 1,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": false,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "mag_plastic",
		  "LoadUnloadModifier": 0,
		  "LootExperience": 5,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0.03,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_mosin_izhmash_mosin_std_762x54_4",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_mosin_izhmash_mosin_std_762x54_4.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": false,
		  "RarityPvE": "Not_exist",
		  "Recoil": 0,
		  "ReloadMagType": "InternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_mosin_izhmash_mosin_std_762x54_4",
		  "SightingRange": 0,
		  "Slots": [],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": true,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "1-3",
		  "Weight": 0.4,
		  "Width": 1,
		  "magAnimationIndex": 0
		};
		setLocale(pistolboltmag, {
			name: "Mosin 366TKM magazine (9.5x39mm)",
			shortName: "Mos.366",
			description: "A 5-round Mosin 366TKM for 9.5x39mm."
		});
		//eagle50 pistol
        eagle50._props.BackgroundColor = "black";
		//grizz50 pistol
        grizz50._props.BackgroundColor = "black";
		grizz50._props.Chambers = [
            {
                "_id": "669fa3f88abd2662d80eee7d",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "669fa3f88abd2662d80eee77",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        grizz50._props.ammoCaliber = "Caliber127x33";
        grizz50._props.defAmmo = "668fe62ac62660a5d8071446";
		//REV50 pistol
        REV50._props.BackgroundColor = "black";
        REV50._props.ammoCaliber = "Caliber127x33";
        REV50._props.defAmmo = "668fe62ac62660a5d8071446";
		setLocale(REV50, {
			name: "REVOLVER 12.7x33mm (.50AE)",
			shortName: "Rev.50",
			description: "A True Gunslinger revolver chambered in 12.7x33mm (.50AE)"
		});
        //REV50mag mag
		setLocale(REV50mag, {
			name: "Cylinder 12.7x33mm (.50AE)",
			shortName: "Cyl.50",
			description: "A 6-round cylinder chambered for 12.7x33mm (.50AE)."
		});
        REV50mag._props.Cartridges = [
            {
                "_id": "66515612ca5e57294f5e3527",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        REV50mag._props.Slots = [
            {
                "_id": "665156168ca9d58731082a0a",
                "_mergeSlotWithChildren": false,
                "_name": "camora_000",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "66515619ddd2bbaccbae878b",
                "_mergeSlotWithChildren": false,
                "_name": "camora_001",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "6651561ed786bdb78ba7577d",
                "_mergeSlotWithChildren": false,
                "_name": "camora_002",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "665156238098aeabb396b22e",
                "_mergeSlotWithChildren": false,
                "_name": "camora_003",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "66515627af664f37df1da465",
                "_mergeSlotWithChildren": false,
                "_name": "camora_004",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "6651562b36f0014c0cb19e14",
                "_mergeSlotWithChildren": false,
                "_name": "camora_005",
                "_parent": "665154c4019e9e7d5ad6d0cc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		//eagle357 pistol
        eagle357._props.BackgroundColor = "red";
		//grizz357 pistol
        grizz357._props.BackgroundColor = "red";
		grizz357._props.Chambers = [
            {
                "_id": "669fa3f88abd2662d80eee7d",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "669fa3f88abd2662d80eee77",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "62330b3ed4dc74626d570b95",
							    "62330bfadc5883093563729b",
							    "62330c18744e5e31df12f516",
							    "62330c40bdd19b369e1e53d1"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        grizz357._props.ammoCaliber = "Caliber9x33R";
        grizz357._props.defAmmo = "62330b3ed4dc74626d570b95";
		setLocale(grizz357, {
			name: "LAR Grizzly .357 Mark V 9x33R pistol",
			shortName: "Grizzly.357",
			description: "The LAR Grizzly .357 Mark V pistol chambered for 9x33R."
		});
		//grizzmag1 mag
        grizzmag1._props.Cartridges = [
            {
                "_id": "68683cd8642520dc2dbd49c5",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "686838eb0859ea2bd8e18c5f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "62330b3ed4dc74626d570b95",
							    "62330bfadc5883093563729b",
							    "62330c18744e5e31df12f516",
							    "62330c40bdd19b369e1e53d1",
								"668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//grizzmag2 mag
        grizzmag2._props.Cartridges = [
            {
                "_id": "68683cd8642520dc2dbd49c5",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "686838eb0859ea2bd8e18c5f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "62330b3ed4dc74626d570b95",
							    "62330bfadc5883093563729b",
							    "62330c18744e5e31df12f516",
							    "62330c40bdd19b369e1e53d1",
								"668fe62ac62660a5d8071446",
                                "66a0d1e0ed648d72fe064d06",
                                "66a0d1f88486c69fce00fdf6",
                                "66a0d1c87d0d369e270bb9de"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//REV357 pistol
        REV357._props.BackgroundColor = "red";
        REV357._props.weapFireType = [
            "single"
        ];
		//g19x pistol
        g19x._props.BackgroundColor = "TracerGreen";
        g19x._props.Chambers = [
            {
                "_id": "63088377b5cd69678408714f",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "63088377b5cd696784087147",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        g19x._props.Slots = [
            {
			  "_id": "63088377b5cd696784087148",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "63088377b5cd696784087147",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "630764fea987397c0816d219",
					  "685782ebcb63ccdc073e6c5b",
					  "685783eaa05975b2c91ca071"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "63088377b5cd696784087149",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "63088377b5cd696784087147",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a7b4960e899ef197b331a2d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "63088377b5cd69678408714a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "63088377b5cd696784087147",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "63075cc5962d0247b029dc2a"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "63088377b5cd69678408714b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "63088377b5cd696784087147",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "5fb651b52b1b027b1f50bcff",
					  "5fb651dc85f90547f674b6f4",
					  "02f02fec0ec0045045000000"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "63088377b5cd69678408714c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical",
			  "_parent": "63088377b5cd696784087147",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a800961159bd4315e3a1657",
					  "5d2369418abbc306c62e0c80",
					  "5b07dd285acfc4001754240d",
					  "56def37dd2720bec348b456a",
					  "5a7b483fe899ef0016170d15",
					  "5a5f1ce64f39f90b401987bc",
					  "560d657b4bdc2da74d8b4572",
					  "5a7b4900e899ef197b331a2a",
					  "6272370ee4013c5d7e31f418",
					  "6272379924e29f06af4d5ecb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "63088377b5cd69678408714d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "63088377b5cd696784087147",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a7ad55551dfba0015068f42"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
        ];
        g19x._props.weapFireType = [
            "single",
            "fullauto"
        ];
		g19x._props.bFirerate = 500;
        g19x._props.ammoCaliber = "Caliber1143x23ACP";
        g19x._props.defAmmo = "5e81f423763d9f754677bf2e";
		setLocale(g19x, {
			name: "Glock 30 11.43x23mm (.45ACP) pistol",
			shortName: "G30",
			description: "The Glock 30 pistol chambered for 11.43x23mm (.45ACP)."
		});
		//x9 pistol
		x9._props.BackgroundColor = "TracerGreen";
		x9._props.Chambers = [
            {
                "_id": "5cadc190ae921500103bb3bc",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5cadc190ae921500103bb3b6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        x9._props.ammoCaliber = "Caliber1143x23ACP";
        x9._props.defAmmo = "5e81f423763d9f754677bf2e";
		setLocale(x9, {
			name: "Wilson Combat EDC x45 11.43x23mm (.45ACP) pistol",
			shortName: "EDC X45",
			description: "The Wilson Combat EDC x45 chambered for 11.43x23mm (.45ACP)."
		});
		//x9mag1 mag
        x9mag1._props.Cartridges = [
            {
                "_id": "574880652459771f6e0b87c4",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "56d59948d2720bb7418b4582",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(x9mag1, {
			name: "Wilson Combat EDC x45 14-round Magazine",
			shortName: "EDC-14",
			description: "A 14-round Wilson Combat EDC x45 magazine for 11.43x23mm (.45ACP)."
		});
		//x9mag2 mag
        x9mag2._props.Cartridges = [
            {
                "_id": "5a718b548dc32e000d46d263",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "5a718b548dc32e000d46d262",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(x9mag2, {
			name: "Wilson Combat EDC x45 16-round Magazine",
			shortName: "EDC-16",
			description: "A 16-round Wilson Combat EDC x45 magazine for 11.43x23mm (.45ACP)."
		});
		//p320mag mag
        p320mag._props.Cartridges = [
            {
                "_id": "5a718b548dc32e000d46d263",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "6851bb61df6b0ce4f48bc269",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(p320mag, {
			name: "SIG Sauer P320 14-round magazine",
			description: "A 14-round SIG Sauer P320 Magazine for 11.43x23mm (.45ACP)"
		});
		//p320 pistol
        p320._props.BackgroundColor = "TracerGreen";
        p320._props.Chambers = [
            {
                "_id": "5a7ae0c351dfba0017554317",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "6851b6e2af2384018031916b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        p320._props.ammoCaliber = "Caliber1143x23ACP";
        p320._props.defAmmo = "5e81f423763d9f754677bf2e";
		setLocale(p320, {
			name: "SIG Sauer P320 11.43x23mm (.45ACP) pistol",
			description: "The SIG Sauer P320 chambered in 11.43x23mm (.45ACP)"
		});
		//usp pistol
        usp._props.BackgroundColor = "TracerGreen";
		//uspmag mag
        uspmag._props.Cartridges = [
            {
                "_id": "6193d338de3cdf1d2614a6fe",
                "_max_count": 10,
                "_name": "cartridges",
                "_parent": "6193d338de3cdf1d2614a6fc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//m45 pistol
        m45._props.BackgroundColor = "TracerGreen";
		m45._props.Slots = [
            {
			  "_id": "5f36a0e5fbf956000b716b67",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81c519cb2b95385c177551",
					  "5f3e7801153b8571434a924c",
					  "5f3e77f59103d430b93f94c1"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5f36a0e5fbf956000b716b68",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5f3e778efcd9b651187d7201",
					  "5e81c6bf763d9f754677beff",
					  "5ef366938cef260c0642acad",
					  "626a9cb151cb5849f6002890"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5f36a0e5fbf956000b716b69",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81edc13397a21db957f6a1",
					  "5f3e7823ddc4f03b010e2045"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5f36a0e5fbf956000b716b6a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "5e81c4ca763d9f754677befa",
					  "5ef3448ab37dfd6af863525c"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5f36a0e5fbf956000b716b6b",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_trigger",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ef32e4d1c1fd62aea6a150d",
					  "5e81c6a2ac2bb513793cdc7f",
					  "5f3e772a670e2a7b01739a52"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5f36a0e5fbf956000b716b6c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_hammer",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5f3e76d86cda304dcc634054",
					  "5ef35f46382a846010715a96",
					  "5ef35d2ac64c5d0dfc0571b0",
					  "5ef35bc243cb350a955a7ccd"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5f36a0e5fbf956000b716b6d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_catch",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81c539cb2b95385c177553",
					  "5f3e777688ca2d00ad199d25",
					  "5ef3553c43cb350a955a7ccb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5f36a0e5fbf956000b716b6e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "5f36a0e5fbf956000b716b65",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a800961159bd4315e3a1657",
					  "5cc9c20cd7f00c001336c65d",
					  "5d2369418abbc306c62e0c80",
					  "5b07dd285acfc4001754240d",
					  "56def37dd2720bec348b456a",
					  "5a7b483fe899ef0016170d15",
					  "5a5f1ce64f39f90b401987bc",
					  "560d657b4bdc2da74d8b4572",
					  "5b3a337e5acfc4704b4a19a0",
					  "6272370ee4013c5d7e31f418",
					  "6272379924e29f06af4d5ecb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
        ];
		m45._props.defMagType = "5e81c4ca763d9f754677befa";
		//REV45 pistol
        REV45._props.BackgroundColor = "TracerGreen";
        REV45._props.weapFireType = [
            "doubleaction"
        ];
        REV45._props.ammoCaliber = "Caliber1143x23ACP";
        REV45._props.defAmmo = "5e81f423763d9f754677bf2e";
        setLocale(REV45, {
			name: "REVOLVER 11.43x23mm (.45ACP)",
			shortName: "Rev.45",
			description: "A simple revolver chambered in 11.43x23mm (.45ACP)"
		});
        //REV45mag mag
		setLocale(REV45mag, {
			name: "Cylinder 11.43x23mm (.45ACP)",
			shortName: "Cyl.45",
			description: "A 6-round cylinder chambered for 11.43x23mm (.45ACP)."
		});
        REV45mag._props.Cartridges = [
            {
                "_id": "624c3074dbbd335e8e6becfb",
                "_max_count": 6,
                "_name": "cartridges",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        REV45mag._props.Slots = [
            {
                "_id": "624c3074dbbd335e8e6becf5",
                "_mergeSlotWithChildren": false,
                "_name": "camora_000",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "624c3074dbbd335e8e6becf6",
                "_mergeSlotWithChildren": false,
                "_name": "camora_001",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "624c3074dbbd335e8e6becf7",
                "_mergeSlotWithChildren": false,
                "_name": "camora_002",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "624c3074dbbd335e8e6becf8",
                "_mergeSlotWithChildren": false,
                "_name": "camora_003",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "624c3074dbbd335e8e6becf9",
                "_mergeSlotWithChildren": false,
                "_name": "camora_004",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            },
            {
                "_id": "624c3074dbbd335e8e6becfa",
                "_mergeSlotWithChildren": false,
                "_name": "camora_005",
                "_parent": "624c3074dbbd335e8e6becf3",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5e81f423763d9f754677bf2e",
                                "5efb0cabfb3e451d70735af5",
                                "5efb0fc6aeb21837e749c801",
                                "5efb0d4f4bc50b58e81710f3",
                                "5ea2a8e200685063ec28c05a"
                            ],
                            "MaxStackCount": 1
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		//g22 pistol
        g22._props.BackgroundColor = "TracerYellow";
        g22._props.Chambers = [
            {
                "_id": "63088377b5cd69678408714f",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        g22._props.ammoCaliber = "Caliber102x22";
        g22._props.defAmmo = "6851ab968c52422fbf785f59";
        g22._props.bFirerate = 550;
        g22._props.weapFireType = [
            "single",
            "fullauto",
        ];
        g22._props.Slots = [
            {
                "_id": "5a7ae0c351dfba0017554312",
                "_mergeSlotWithChildren": false,
                "_name": "mod_barrel",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a6b5b8a8dc32e001207faf3",
                                "5a6b5e468dc32e001207faf5",
                                "5a6b60158dc32e000a31138b",
                                "5a6b5f868dc32e000a311389",
                                "5a6b5ed88dc32e000c52ec86",
                                "5b1fa9ea5acfc40018633c0a"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5a7ae0c351dfba0017554313",
                "_mergeSlotWithChildren": false,
                "_name": "mod_pistol_grip",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7b4960e899ef197b331a2d"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5a7ae0c351dfba0017554314",
                "_mergeSlotWithChildren": false,
                "_name": "mod_reciever",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "615d8dbd290d254f5e6b2ed6",
                                "5a6f5e048dc32e00094b97da",
                                "5a9685b1a2750c0032157104",
                                "5a6f5f078dc32e00094b97dd",
                                "5a702d198dc32e000b452fc3",
                                "5a7033908dc32e000a311392",
                                "5a7afa25e899ef00135e31b0",
                                "5a71e22f8dc32e00094b97f4",
                                "5a71e4f48dc32e001207fb26",
                                "5b1faa0f5acfc40dc528aeb5"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5a7ae0c351dfba0017554315",
                "_mergeSlotWithChildren": false,
                "_name": "mod_magazine",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "AnimationIndex": 0,
                            "Filter": [
							  "6851b17ddcbd0df4a2b4c65f",
							  "68578ef2a309a2ba960103d9",
							  "9a5e3fa7c8205cf253799070"
                            ]
                        }
                    ]
                },
                "_proto": "55d30c394bdc2dae468b4577",
                "_required": false
            },
            {
                "_id": "5a7ae0c351dfba0017554316",
                "_mergeSlotWithChildren": false,
                "_name": "mod_tactical",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7ad74e51dfba0015068f45",
                                "5a800961159bd4315e3a1657",
                                "5cc9c20cd7f00c001336c65d",
                                "5d2369418abbc306c62e0c80",
                                "5b07dd285acfc4001754240d",
                                "56def37dd2720bec348b456a",
                                "5a7b483fe899ef0016170d15",
                                "5a5f1ce64f39f90b401987bc",
                                "560d657b4bdc2da74d8b4572",
                                "5a7ad4af51dfba0013379717",
                                "5a7b4900e899ef197b331a2a",
                                "6272370ee4013c5d7e31f418",
                                "6272379924e29f06af4d5ecb"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5a7ae46be899ef00135e19f3",
                "_mergeSlotWithChildren": false,
                "_name": "mod_mount",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7ad55551dfba0015068f42"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5de4d2bfa842d3091d0f7ea7",
                "_mergeSlotWithChildren": false,
                "_name": "mod_stock",
                "_parent": "6850956dcf12c18a4d8ed9ab",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5d1c702ad7ad1a632267f429"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            }
        ];
		//xc pistol
        xc._props.BackgroundColor = "TracerYellow";
		xc._props.Chambers = [
            {
                "_id": "5a7ae0c351dfba0017554317",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5a7ae0c351dfba0017554310",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        xc._props.ammoCaliber = "Caliber102x22";
        xc._props.defAmmo = "6851ab968c52422fbf785f59";
		setLocale(xc, {
			name: "Staccato XC-40 10.2x22mm (.40S&W) pistol",
			shortName: "XC-40",
			description: "The Staccato XC-40 pistol chambered in 10.2x22mm (.40S&W)"
		});
		//xcmag1 mag
        xcmag1._props.Cartridges = [
            {
                "_id": "5a718b548dc32e000d46d263",
                "_max_count": 15,
                "_name": "cartridges",
                "_parent": "5a718b548dc32e000d46d262",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//xcmag2 mag
        xcmag2._props.Cartridges = [
            {
                "_id": "5c920e902e221644f31c3c9b",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "5c920e902e221644f31c3c99",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//prod40 pistol
        prod40._props.BackgroundColor = "TracerYellow";
		prod40._props.Chambers = [
            {
                "_id": "665fe5ded041b9bfc796cad3",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "665fe0e865683281eb8e7ed6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        prod40._props.ammoCaliber = "Caliber102x22";
        prod40._props.defAmmo = "6851ab968c52422fbf785f59";
		setLocale(prod40, {
			name: "DS Prodigy-40 10.2x22mm (.40S&W) pistol",
			shortName: "Prodigy-40",
			description: "The Prodigy from Springfield Armory pistol Custom chambered in 10.2x22mm (.40S&W)"
		});
		//prodmag mag1
        prodmag._props.Cartridges = [
            {
                "_id": "5a718b548dc32e000d46d263",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "5a718b548dc32e000d46d262",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(prodmag, {
			name: "DS Prodigy 17-round 10.2x22mm (.40S&W) magazine",
			description: "a standard 17-round DS Prodigy magazine for 10.2x22mm (.40S&W)"
		});
		//grachmag mag
        grachmag._props.Cartridges = [
            {
                "_id": "576a62b72459771e7c64ef26",
                "_max_count": 12,
                "_name": "cartridges",
                "_parent": "576a5ed62459771e9c2096cb",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        setLocale(grachmag, {
			name: "S&W 410 12-round magazine",
			shortName: "410 mag.",
			description: "A 12-round Smith & Wesson Model 410 magazine 10.2x22mm (.40S&W)"
		});
		//grach pistol
        grach._props.BackgroundColor = "TracerYellow";
        grach._props.Chambers = [
            {
                "_id": "576a599b2459771e7b1bc4f2",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "576a581d2459771e7b1bc4f1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        grach._props.ammoCaliber = "Caliber102x22";
        grach._props.defAmmo = "6851ab968c52422fbf785f59";
		setLocale(grach, {
			name: "S&W Model 410 10.2x22mm (.40S&W) pistol",
			shortName: "S&W-410",
			description: "A Smith & Wesson Model 410 pistol chambered in 10.2x22mm (.40S&W)"
		});
		//pb pistol
        pb._props.BackgroundColor = "TracerYellow";
        pb._props.Chambers = [
            {
                "_id": "56e05a2ad2720bb4668b45a6",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "56e0598dd2720bb5668b45a6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        pb._props.ammoCaliber = "Caliber102x22";
        pb._props.defAmmo = "6851ab968c52422fbf785f59";
		setLocale(pb, {
			name: "PB-40 10.2x22mm (.40S&W)",
			shortName: "PB-40",
			description: "A custom PB silenced pistol modified to chambered and shoot 10.2x22mm (.40S&W)"
		});
		//rev10 pistol
		rev10._id = "66015072e9f84d5680039678";
		rev10._name = "weapon_chiappa_rhino_200ds_9x19";
		rev10._parent = "617f1ef5e8b54b0998387733";
		rev10._type = "Item";
		rev10._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.112,
		  "AimSensitivity": 0.65,
		  "AllowFeed": false,
		  "AllowJam": false,
		  "AllowMisfire": false,
		  "AllowOverheat": false,
		  "AllowSlide": false,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "TracerYellow",
		  "BaseMalfunctionChance": 0.1495,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.01,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": false,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.28,
		  "Chambers": [],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 1,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_chiappa_rhino_200ds_9x19",
		  "DeviationCurve": 2,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 0.7,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1,
		  "Ergonomics": 95,
		  "ExamineExperience": 4,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_chiappa_rhino_200ds_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 2800,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -1.8,
			"y": 1.8,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/rhino/weapon_chiappa_rhino_200ds_9x19_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 28,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Common",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.009,
		  "RecoilCategoryMultiplierHandRotation": 0.26,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.46,
			"z": -0.01
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 200,
		  "RecoilForceUp": 306,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.57,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 6.9,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 3,
		  "RecolDispersion": 10,
		  "ReloadMode": "InternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 70,
		  "RepairSpeed": 12,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_chiappa_rhino_200ds_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "624c2e8614da335f1e034d8e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "66015072e9f84d5680039678",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "619f54a1d25cbd424731fb99"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "624c2e8614da335f1e034d8f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_front",
			  "_parent": "66015072e9f84d5680039678",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f52454c58466fe122843b",
					  "619f4d304c58466fe1228437"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "624c2e8614da335f1e034d90",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "66015072e9f84d5680039678",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f4ab2d25cbd424731fb95",
					  "619f4bffd25cbd424731fb97"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "Holster",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.001,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.003,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 3.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.103835426,
						"value": -0.9264997
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.456570446,
						"value": 0.151092529
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.5,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber102x22",
		  "bEffDist": 70,
		  "bFirerate": 30,
		  "bHearDist": 1,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "6851ab968c52422fbf785f59",
		  "defMagType": "619f54a1d25cbd424731fb99",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": false,
		  "shotgunDispersion": 20,
		  "weapClass": "pistol",
		  "weapFireType": [
			"doubleaction"
		  ],
		  "weapUseType": "secondary"
		};
		rev10._proto = "54491c4f4bdc2db1078b4568";
		setLocale(rev10, {
			name: "REVOLVER 10.2x22mm (.40S&W)",
			shortName: "Rev.40",
			description: "A simple revolver chambered in 10.2x22mm (.40S&W)"
		});
        //rev10mag mag
		setLocale(rev10mag, {
			name: "Cylinder 10.2x22/9x33R (.40S&W/.357Mag)",
			shortName: "Cyl40/357",
			description: "A 6-round cylinder chambered for 10.2x22mm (.40S&W) and 9x33R (.357Mag)."
		});
        rev10mag._props = {
          "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": false,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "619f54a1d25cbd424731fba0",
			  "_max_count": 6,
			  "_name": "cartridges",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [],
		  "Description": "mag_mc_255_cillinder_5",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -2,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 1,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": true,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 0,
		  "LootExperience": 5,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_mc_255_cillinder_5",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_rhino_chiappa_rhino_cylinder_9x33r_6.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": false,
		  "RarityPvE": "Not_exist",
		  "Recoil": 0,
		  "ReloadMagType": "InternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_mc_255_cillinder_5",
		  "SightingRange": 0,
		  "Slots": [
			{
			  "_id": "619f54a1d25cbd424731fb9b",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_000",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "619f54a1d25cbd424731fb9c",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_001",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "619f54a1d25cbd424731fb9d",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_002",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "619f54a1d25cbd424731fb9e",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_003",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "619f54a1d25cbd424731fb9f",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_004",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "61a5f8f6d629293c9830ad4a",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_005",
			  "_parent": "619f54a1d25cbd424731fb99",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "62330b3ed4dc74626d570b95",
					  "62330bfadc5883093563729b",
					  "62330c18744e5e31df12f516",
					  "62330c40bdd19b369e1e53d1",
					  "6851add2caf8415c3bb32142",
					  "6851ab968c52422fbf785f59",
					  "6851a9c7efa6d303c471beb2",
					  "6851a7436b5a01959e6f54f9"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "",
		  "Weight": 0.11,
		  "Width": 1,
		  "magAnimationIndex": 0
		};
		//g1719mag3 mag---------------------------------------- Caliber9x21 pistols
        g1719mag3._props.Cartridges = [
            {
                "_id": "5a718f958dc32e00094b97e8",
                "_max_count": 40,
                "_name": "cartridges",
                "_parent": "5a718f958dc32e00094b97e7",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(g1719mag3, {
			name: "Glock 17/21 40-round 9x21mm Magazine",
			shortName: "G21-40",
			description: "A Glock 40-round 9x21mm Magazine"
		});
		//g1719mag2 mag
        g1719mag2._props.Cartridges = [
            {
                "_id": "630769c4962d0247b029dc61",
                "_max_count": 24,
                "_name": "cartridges",
                "_parent": "630769c4962d0247b029dc60",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(g1719mag2, {
			name: "Glock 17/21 24-round 9x21mm Magazine",
			shortName: "G21-24",
			description: "A Glock 24-round 9x21mm Magazine"
		});
		//g1719mag1 mag
        g1719mag1._props.Cartridges = [
            {
                "_id": "5a718b548dc32e000d46d263",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "5a718b548dc32e000d46d262",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        setLocale(g1719mag1, {
			name: "Glock 17/21 17-round 9x21mm Magazine",
			shortName: "G21-17",
			description: "A Glock 17-round 9x21mm Magazine"
		});
		//g1719 pistol
        g1719._props.BackgroundColor = "orange";
        g1719._props.Chambers = [
            {
                "_id": "5b1fa9b25acfc40018633c09",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        g1719._props.Slots = [
            {
                "_id": "5b1fa9b25acfc40018633c03",
                "_mergeSlotWithChildren": false,
                "_name": "mod_barrel",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5b1fa9ea5acfc40018633c0a",
                                "5a6b5b8a8dc32e001207faf3",
                                "5a6b5e468dc32e001207faf5",
                                "5a6b60158dc32e000a31138b",
                                "5a6b5f868dc32e000a311389",
                                "5a6b5ed88dc32e000c52ec86"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5b1fa9b25acfc40018633c04",
                "_mergeSlotWithChildren": false,
                "_name": "mod_pistol_grip",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7b4960e899ef197b331a2d"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5b1fa9b25acfc40018633c05",
                "_mergeSlotWithChildren": false,
                "_name": "mod_reciever",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5b1faa0f5acfc40dc528aeb5",
                                "615d8dbd290d254f5e6b2ed6",
                                "5a6f5e048dc32e00094b97da",
                                "5a9685b1a2750c0032157104",
                                "5a6f5f078dc32e00094b97dd",
                                "5a702d198dc32e000b452fc3",
                                "5a7033908dc32e000a311392",
                                "5a7afa25e899ef00135e31b0",
                                "5a71e22f8dc32e00094b97f4",
                                "5a71e4f48dc32e001207fb26"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5b1fa9b25acfc40018633c06",
                "_mergeSlotWithChildren": false,
                "_name": "mod_magazine",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "AnimationIndex": 0,
                            "Filter": [
                                "5a718b548dc32e000d46d262",
                                "630769c4962d0247b029dc60",
								"5a718f958dc32e00094b97e7"
                            ]
                        }
                    ]
                },
                "_proto": "55d30c394bdc2dae468b4577",
                "_required": false
            },
            {
                "_id": "5b1fa9b25acfc40018633c07",
                "_mergeSlotWithChildren": false,
                "_name": "mod_tactical",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a800961159bd4315e3a1657",
                                "5cc9c20cd7f00c001336c65d",
                                "5d2369418abbc306c62e0c80",
                                "5b07dd285acfc4001754240d",
                                "56def37dd2720bec348b456a",
                                "5a7b483fe899ef0016170d15",
                                "5a5f1ce64f39f90b401987bc",
                                "560d657b4bdc2da74d8b4572",
                                "5a7ad4af51dfba0013379717",
                                "5a7b4900e899ef197b331a2a",
                                "6272370ee4013c5d7e31f418",
                                "6272379924e29f06af4d5ecb"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5b1fa9b25acfc40018633c08",
                "_mergeSlotWithChildren": false,
                "_name": "mod_mount",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7ad55551dfba0015068f42"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5d1c70e9d7ad1a7bb3348a16",
                "_mergeSlotWithChildren": false,
                "_name": "mod_stock",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5d1c702ad7ad1a632267f429"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            }
        ];
        g1719._props.weapFireType = [
            "single",
            "fullauto",
        ];
        g1719._props.ammoCaliber = "Caliber9x21";
        g1719._props.defAmmo = "5a26abfac4a28232980eabff";
		g1719._props.bFirerate = 600;
        setLocale(g1719, {
			name: "Glock 17/21 9x21 pistol",
			shortName: "G21",
			description: "An Italian Glock 17/21 pistol chambered in 9×21mm modified with Fullauto switch"
		});
		//prod21mag
        prod21mag._props.Cartridges = [
            {
                "_id": "5a718b548dc32e000d46d263",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "5a718b548dc32e000d46d262",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		prod21mag._props.Prefab = {
            "path": "WeaponProdigy/prodigy_magazine.bundle",
			"rcid": ""
		};
		setLocale(prod21mag, {
			name: "Force 99 17-round magazine",
			shortName: "F99-17",
			description: "Force 99 / Force Carry 17-round 9×21mm magazine"
		});
		//prod21 pistol
        prod21._props.BackgroundColor = "orange";
		prod21._props.Chambers = [
            {
                "_id": "675cebc63d9a123fdd358aa6",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "675ceb83e25d80bc676e15a6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        prod21._props.Slots = [
            {
			  "_id": "675cebc1b32ecf49bb1b5a8a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "665fe61369cb629f514cec21",
					  "675ce8e8f1bd745f74ef5cd8",
					  "675cea42c3b11186fbf69b52"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "675cebb8a29ff5da1715b099",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "665fe62bfdf6dce07f16e726",
					  "675ce9f95e28aaf887778a4b"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "675cebb585e0a95107c47a87",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "684b261ee900b79b5be17c74"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "675cebb1dab02e0fe75b832c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_trigger",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "665fe64b7b6c44d885b755a8"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "675cebae060bd15192259c7f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_hammer",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "684602c4cb2dfb57366dbea3",
					  "684606542ae9fafc455c4360",
					  "68460695d918c58b53030c31",
					  "6846069e5a768dfe9bf56af1",
					  "5e81c550763d9f754677befd",
					  "5f3e76d86cda304dcc634054",
					  "5ef35f46382a846010715a96",
					  "5ef35d2ac64c5d0dfc0571b0",
					  "5ef35bc243cb350a955a7ccd",
					  "665fe6a117ff1ba8218d680c",
					  "677c9e9d8949d89b64a3baa5"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "675cebaaf023bbad774c8a59",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_catch",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "665fe6b9c3f47f67713858df"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "675ceba73f1a0ee06bec555f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical",
			  "_parent": "675ceb83e25d80bc676e15a6",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a800961159bd4315e3a1657",
					  "5cc9c20cd7f00c001336c65d",
					  "5d2369418abbc306c62e0c80",
					  "5b07dd285acfc4001754240d",
					  "56def37dd2720bec348b456a",
					  "5a7b483fe899ef0016170d15",
					  "6272370ee4013c5d7e31f418",
					  "6272379924e29f06af4d5ecb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		];
		prod21._props.ammoCaliber = "Caliber9x21";
        prod21._props.defAmmo = "5a26abfac4a28232980eabff";
		setLocale(prod21, {
			name: "Force 99 9x21mm pistol",
			shortName: "F99",
			description: "Force 99 / Force Carry pistol chambered in 9×21mm"
		});
		//p226 pistol
        p226._props.BackgroundColor = "orange";
		p226._props.Chambers = [
            {
                "_id": "56d5aef7d2720be4418b456a",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "56d59856d2720bd8418b456a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        p226._props.ammoCaliber = "Caliber9x21";
        p226._props.defAmmo = "5a26abfac4a28232980eabff";
		setLocale(p226, {
			name: "S.D.M. XM9 9x21mm pistol",
			shortName: "XM9",
			description: "The SDM XM9 is a variant of the NP22 chambered in 9×21mm"
		});
		//p226mag1 mag
        p226mag1._props.Cartridges = [
            {
                "_id": "574880652459771f6e0b87c4",
                "_max_count": 14,
                "_name": "cartridges",
                "_parent": "56d59948d2720bb7418b4582",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(p226mag1, {
			name: "S.D.M. XM9 14-round magazine",
			shortName: "XM9-14",
			description: "Standard S.D.M. XM9 14-round 9×21mm magazine"
		});
		//p226mag2 mag
        p226mag2._props.Cartridges = [
            {
                "_id": "5c920e902e221644f31c3c9b",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "5c920e902e221644f31c3c99",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        setLocale(p226mag2, {
			name: "S.D.M. XM9 17-round magazine",
			shortName: "XM9-17",
			description: "Standard S.D.M. XM9 17-round 9×21mm magazine"
		});
		//m93 pistol
        m93._props.BackgroundColor = "orange";
        m93._props.Chambers = [
            {
                "_id": "5cadc190ae921500103bb3bd",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "576a581d2459771e7b1bc4f1",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		m93._props.weapFireType = [
            "single",
            "fullauto"
        ];
		m93._props.bFirerate = 600;
        m93._props.ammoCaliber = "Caliber9x21";
        m93._props.defAmmo = "5a26abfac4a28232980eabff";
		setLocale(m93, {
			name: "Beretta-98FS 9x21mm pistol",
			shortName: "98FS",
			description: "A Beretta-98FS Series pistol from CZ chambered in 9x21mm modified with a fullauto switch"
		});
		//cz21 pistol
		cz21._props.BackgroundColor = "orange";
		cz21._props.Chambers = [
            {
                "_id": "5cadc190ae921500103bb3bd",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5cadc190ae921500103bb3b6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		cz21._props.ammoCaliber = "Caliber9x21";
        cz21._props.defAmmo = "5a26abfac4a28232980eabff";
		setLocale(cz21, {
			name: "CZ 100 B 9x21mm pistol",
			shortName: "CZ-100",
			description: "A polymer-framed, striker-fired pistol from CZ chambered in 9x21mm"
		});
		//czmag mag
        czmag._props.Cartridges = [
            {
                "_id": "602286df23506e50807090c8",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "602286df23506e50807090c6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952",
								"5efb0da7a29a85116f6ea05f",
							    "5c3df7d588a4501f290594e5",
							    "58864a4f2459770fcc257101",
							    "56d59d3ad2720bdb418b4577",
							    "5c925fa22e221601da359b7b",
							    "5a3c16fe86f77452b62de32a",
							    "5efb0e16aeb21837e749c7ff",
							    "5c0d56a986f774449d5de529",
							    "64b7bbb74b75259c590fa897",
								"5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(czmag, {
			name: "CZ 16-round Magazine",
			shortName: "CZ mag",
			description: "A standard CZ 16-round Magazine"
		});
		//c9 pistol
        c9._props.BackgroundColor = "orange";
		c9._props.Chambers = [
            {
                "_id": "5a7ae0c351dfba0017554317",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5a7ae0c351dfba0017554310",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        c9._props.ammoCaliber = "Caliber9x21";
        c9._props.defAmmo = "5a26abfac4a28232980eabff";
		setLocale(c9, {
			name: "C-9 9x21mm pistol",
			shortName: "C-9",
			description: "The Hi-Point Model C-9 pistol is custom fit with a barrel to handle pressures of 9x21mm"
		});
		//c9mag mag1
		setLocale(c9mag, {
			name: "C-9 9x21mm magazine",
			shortName: "C-9",
			description: "The Hi-Point Model C-9 is Magazine modified to feed 9x21mm"
		});
        c9mag._props.Cartridges = [
            {
                "_id": "679f2842fbda5d946f32e321",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "679f24edc0aba3ffa139b03f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//g18 pistol---------------------------------------- Caliber9x19PARA pistols
        g18._props.BackgroundColor = "blue";
        g18._props.Slots = [
            {
                "_id": "5a7ae0c351dfba0017554312",
                "_mergeSlotWithChildren": false,
                "_name": "mod_barrel",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a6b5b8a8dc32e001207faf3",
                                "5a6b5e468dc32e001207faf5",
                                "5a6b60158dc32e000a31138b",
                                "5a6b5f868dc32e000a311389",
                                "5a6b5ed88dc32e000c52ec86",
                                "5b1fa9ea5acfc40018633c0a"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5a7ae0c351dfba0017554313",
                "_mergeSlotWithChildren": false,
                "_name": "mod_pistol_grip",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7b4960e899ef197b331a2d"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5a7ae0c351dfba0017554314",
                "_mergeSlotWithChildren": false,
                "_name": "mod_reciever",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "615d8dbd290d254f5e6b2ed6",
                                "5a6f5e048dc32e00094b97da",
                                "5a9685b1a2750c0032157104",
                                "5a6f5f078dc32e00094b97dd",
                                "5a702d198dc32e000b452fc3",
                                "5a7033908dc32e000a311392",
                                "5a7afa25e899ef00135e31b0",
                                "5a71e22f8dc32e00094b97f4",
                                "5a71e4f48dc32e001207fb26",
                                "5b1faa0f5acfc40dc528aeb5"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": true
            },
            {
                "_id": "5a7ae0c351dfba0017554315",
                "_mergeSlotWithChildren": false,
                "_name": "mod_magazine",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "AnimationIndex": 0,
                            "Filter": [
                                "5a718da68dc32e000d46d264",
                                "5a7ad2e851dfba0016153692",
								"599860ac86f77436b225ed1a"
                            ]
                        }
                    ]
                },
                "_proto": "55d30c394bdc2dae468b4577",
                "_required": false
            },
            {
                "_id": "5a7ae0c351dfba0017554316",
                "_mergeSlotWithChildren": false,
                "_name": "mod_tactical",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7ad74e51dfba0015068f45",
                                "5a800961159bd4315e3a1657",
                                "5cc9c20cd7f00c001336c65d",
                                "5d2369418abbc306c62e0c80",
                                "5b07dd285acfc4001754240d",
                                "56def37dd2720bec348b456a",
                                "5a7b483fe899ef0016170d15",
                                "5a5f1ce64f39f90b401987bc",
                                "560d657b4bdc2da74d8b4572",
                                "5a7ad4af51dfba0013379717",
                                "5a7b4900e899ef197b331a2a",
                                "6272370ee4013c5d7e31f418",
                                "6272379924e29f06af4d5ecb"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5a7ae46be899ef00135e19f3",
                "_mergeSlotWithChildren": false,
                "_name": "mod_mount",
                "_parent": "5b1fa9b25acfc40018633c01",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5a7ad55551dfba0015068f42"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            },
            {
                "_id": "5de4d2bfa842d3091d0f7ea7",
                "_mergeSlotWithChildren": false,
                "_name": "mod_stock",
                "_parent": "5a7ae0c351dfba0017554310",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5d1c702ad7ad1a632267f429"
                            ],
                            "Shift": 0
                        }
                    ]
                },
                "_proto": "55d30c4c4bdc2db4468b457e",
                "_required": false
            }
        ];
		g18._props.weapFireType = [
            "single",
            "fullauto"
        ];
		g18._props.bFirerate = 750;
		//viper19 pistol
        viper19._props.BackgroundColor = "blue";
		viper19._props.Slots = [
            {
				"_id": "684c843f83d5e5a2a8d88d9c",
				"_mergeSlotWithChildren": false,
				"_name": "mod_barrel",
				"_parent": "684c82392d2fcfb8cf184096",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b2662bab8ebd87f683c57",
								"684c83519d828b835e4de523"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c843d426ad37aaf1fed90",
				"_mergeSlotWithChildren": false,
				"_name": "mod_reciever",
				"_parent": "684c82392d2fcfb8cf184096",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b2623dd333cf908b7c695",
								"684c833b3bdccfaa40d0a6dd",
								"684e0bef63b548c92ff2e134"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c843c85e8ccaf01b7fbd8",
				"_mergeSlotWithChildren": false,
				"_name": "mod_magazine",
				"_parent": "684c82392d2fcfb8cf184096",
				"_props": {
					"filters": [
						{
							"AnimationIndex": 0,
							"Filter": [
								"684c82b542181ad26bb14ba7"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "684c843ad2f0297e975e2a0f",
				"_mergeSlotWithChildren": false,
				"_name": "mod_trigger",
				"_parent": "684c82392d2fcfb8cf184096",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b2626a61732cce6be2fdc",
								"684c82e76dabc752e00593bb"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c8438fe78e468c2df0e56",
				"_mergeSlotWithChildren": false,
				"_name": "mod_hammer",
				"_parent": "684c82392d2fcfb8cf184096",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b262a5aa7a321ae3a7b5b",
								"684c8311b6f88a4f907a56da"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c8436f7ad62300987546a",
				"_mergeSlotWithChildren": false,
				"_name": "mod_tactical",
				"_parent": "684c82392d2fcfb8cf184096",
				"_props": {
					"filters": [
						{
							"Filter": [
								"5a800961159bd4315e3a1657",
								"5cc9c20cd7f00c001336c65d",
								"5d2369418abbc306c62e0c80",
								"5b07dd285acfc4001754240d",
								"56def37dd2720bec348b456a",
								"5a7b483fe899ef0016170d15",
								"5a5f1ce64f39f90b401987bc",
								"560d657b4bdc2da74d8b4572",
								"6272370ee4013c5d7e31f418",
								"6272379924e29f06af4d5ecb",
								"68363c6fbfd14a9526e8601b"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": false
			}
		];
        setLocale(viper19, {
			name: "Sand Viper-19 9x18pm pistol",
			shortName: "Viper-19",
		});
		//viper19mag
        viper19mag._props.Cartridges = [
            {
                "_id": "5f3e77b26cda304dcc634059",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "684c82b542181ad26bb14ba7",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897",
								"5a269f97c4a282000b151807",
							    "5a26abfac4a28232980eabff",
							    "5a26ac06c4a282000c5a90a8",
							    "5a26ac0ec4a28200741e1e18",
							    "6576f93989f0062e741ba952",
							    "6576f4708ca9c4381d16cd9d"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//m9mag1 mag
        m9mag1._props.Cartridges = [
            {
                "_id": "5cadc2e0ae9215051e1c21e9",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "5cadc2e0ae9215051e1c21e7",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
							    "5c3df7d588a4501f290594e5",
							    "58864a4f2459770fcc257101",
							    "56d59d3ad2720bdb418b4577",
							    "5c925fa22e221601da359b7b",
							    "5a3c16fe86f77452b62de32a",
							    "5efb0e16aeb21837e749c7ff",
							    "5c0d56a986f774449d5de529",
							    "64b7bbb74b75259c590fa897",
								"5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952",
								"573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//m9mag2 mag
        m9mag2._props.Cartridges = [
            {
                "_id": "676176b762e0497044079f4b",
                "_max_count": 24,
                "_name": "cartridges",
                "_parent": "676176b762e0497044079f49",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
							    "5c3df7d588a4501f290594e5",
							    "58864a4f2459770fcc257101",
							    "56d59d3ad2720bdb418b4577",
							    "5c925fa22e221601da359b7b",
							    "5a3c16fe86f77452b62de32a",
							    "5efb0e16aeb21837e749c7ff",
							    "5c0d56a986f774449d5de529",
							    "64b7bbb74b75259c590fa897",
								"5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952",
								"573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		m9mag3._props.Cartridges = [
            {
                "_id": "676176b762e0497044079f4b",
                "_max_count": 15,
                "_name": "cartridges",
                "_parent": "676176b762e0497044079f49",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
							    "5c3df7d588a4501f290594e5",
							    "58864a4f2459770fcc257101",
							    "56d59d3ad2720bdb418b4577",
							    "5c925fa22e221601da359b7b",
							    "5a3c16fe86f77452b62de32a",
							    "5efb0e16aeb21837e749c7ff",
							    "5c0d56a986f774449d5de529",
							    "64b7bbb74b75259c590fa897",
								"5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952",
								"573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        //m9 pistol
        m9._props.BackgroundColor = "blue";
		//aps mag
        apsmag._props.Cartridges = [
            {
                "_id": "5a17fb03fcdbcbcae6687290",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5a17fb03fcdbcbcae668728f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897",
								"5a269f97c4a282000b151807",
                                "5a26abfac4a28232980eabff",
                                "5a26ac06c4a282000c5a90a8",
                                "5a26ac0ec4a28200741e1e18",
                                "6576f4708ca9c4381d16cd9d",
                                "6576f93989f0062e741ba952"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        setLocale(apsmag, {
			name: "APS 20-round Magazine",
		});
		//aps pistol
        aps._props.BackgroundColor = "blue";
        aps._props.Chambers = [
            {
                "_id": "5a17f98cfcdbcb0980087292",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5a17f98cfcdbcb0980087290",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        aps._props.ammoCaliber = "Caliber9x19PARA";
        aps._props.defAmmo = "5c3df7d588a4501f290594e5";
		setLocale(viper18, {
			name: "Stechkin APS 9x19 machine pistol",
			shortName: "APS-19",
			description: "A Stechkin APS machine pistol, fitted with a custom barrel that can withstand 9x19PARA pressure."
		});
		//cz19 pistol
		cz19._props.BackgroundColor = "blue";
		cz19._props.Chambers = [
            {
                "_id": "5cadc190ae921500103bb3bd",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5cadc190ae921500103bb3b6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
		cz19._props.ammoCaliber = "Caliber9x19PARA";
        cz19._props.defAmmo = "5c3df7d588a4501f290594e5";
		//PMt pistol
        PMt._props.BackgroundColor = "blue";
        PMt._props.Chambers = [
            {
                "_id": "5792051224597773dd2097b1",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "579204f224597773d619e051",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5efb0da7a29a85116f6ea05f",
                                "5c3df7d588a4501f290594e5",
                                "58864a4f2459770fcc257101",
                                "56d59d3ad2720bdb418b4577",
                                "5c925fa22e221601da359b7b",
                                "5a3c16fe86f77452b62de32a",
                                "5efb0e16aeb21837e749c7ff",
                                "5c0d56a986f774449d5de529",
                                "64b7bbb74b75259c590fa897"
                            ],
                            "MaxStackCount": 0
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        PMt._props.ammoCaliber = "Caliber9x19PARA";
        PMt._props.defAmmo = "5c3df7d588a4501f290594e5";
		setLocale(PMt, {
			name: "Makarov PM 9x19 threaded",
			shortName: "PM (t)",
			description: "A Makarov PM pistol, Machine fitted with a custom threaded barrel that can withstand 9x19PARA pressure."
		});
		//---------------------------------------- Caliber9x18PM pistols
		//viper 18 pistol
        viper18._props.BackgroundColor = "default";
        viper18._props.Chambers = [
            {
                "_id": "66f13ea4a59ca5bb8450b752",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "684b257022b8260501141308",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        viper18._props.Slots = [
			{
				"_id": "684c847b7849c73927cc54e5",
				"_mergeSlotWithChildren": false,
				"_name": "mod_barrel",
				"_parent": "684b257022b8260501141308",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b2662bab8ebd87f683c57",
								"684c83519d828b835e4de523"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c8478196977fc3a434285",
				"_mergeSlotWithChildren": false,
				"_name": "mod_reciever",
				"_parent": "684b257022b8260501141308",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b2623dd333cf908b7c695",
								"684c833b3bdccfaa40d0a6dd",
								"684e0bef63b548c92ff2e134"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c8477a9c3dd9d9959d291",
				"_mergeSlotWithChildren": false,
				"_name": "mod_magazine",
				"_parent": "684b257022b8260501141308",
				"_props": {
					"filters": [
						{
							"AnimationIndex": 0,
							"Filter": [
								"684e0c09f79c6ec37bba1cca"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "684c84752cc12f86f0987523",
				"_mergeSlotWithChildren": false,
				"_name": "mod_trigger",
				"_parent": "684b257022b8260501141308",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b2626a61732cce6be2fdc",
								"684c82e76dabc752e00593bb"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c8473f1fe32895ad6ae27",
				"_mergeSlotWithChildren": false,
				"_name": "mod_hammer",
				"_parent": "684b257022b8260501141308",
				"_props": {
					"filters": [
						{
							"Filter": [
								"684b262a5aa7a321ae3a7b5b",
								"684c8311b6f88a4f907a56da"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": true
			},
			{
				"_id": "684c8472bc26dd3220dad7bd",
				"_mergeSlotWithChildren": false,
				"_name": "mod_tactical",
				"_parent": "684b257022b8260501141308",
				"_props": {
					"filters": [
						{
							"Filter": [
								"5a800961159bd4315e3a1657",
								"5cc9c20cd7f00c001336c65d",
								"5d2369418abbc306c62e0c80",
								"5b07dd285acfc4001754240d",
								"56def37dd2720bec348b456a",
								"5a7b483fe899ef0016170d15",
								"5a5f1ce64f39f90b401987bc",
								"560d657b4bdc2da74d8b4572",
								"6272370ee4013c5d7e31f418",
								"6272379924e29f06af4d5ecb",
								"68363c6fbfd14a9526e8601b"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": false
			}
		];
		viper18._props.ammoCaliber = "Caliber9x18PM";
        viper18._props.defAmmo = "57371eb62459776125652ac1";
        setLocale(viper18, {
			name: "Pit Viper-18 9x18pm pistol",
			shortName: "Viper-18",
			description: "A custom version of the Pit Viper converted to chamber 9x18pm pistol"
		});
		//viper18mag
        viper18mag._props.Cartridges = [
            {
                "_id": "5f3e77b26cda304dcc634059",
                "_max_count": 17,
                "_name": "cartridges",
                "_parent": "684e0c09f79c6ec37bba1cca",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(viper18mag, {
			name: "Pit Viper-18 9x18pm magazine",
			shortName: "Vp18",
			description: "A custom version of the Pit Viper magazine to feed 9x18pm"
		});
		//pl15 pistol
        pl15._props.BackgroundColor = "default";
        pl15._props.Chambers = [
            {
                "_id": "602a9740da11d6478d5a06e5",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "602a9740da11d6478d5a06dc",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        pl15._props.ammoCaliber = "Caliber9x18PM";
        pl15._props.defAmmo = "57371eb62459776125652ac1";
		setLocale(pl15, {
			name: "MP-444 Bagira 9x18pm pistol",
			shortName: "MP-444",
			description: "an MP-444 Bagira is a 9x18pm pistol designed in Russia at the Izhevsk Mechanical Plant (IMZ)"
		});
        //PL15 mag
        PL15mag._props.Cartridges = [
            {
                "_id": "602286df23506e50807090c8",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "602286df23506e50807090c6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		//m92fs pistol
        m92fs._props.BackgroundColor = "default";
		m92fs._props.Chambers = [
            {
                "_id": "5cadc190ae921500103bb3bd",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5cadc190ae921500103bb3b6",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        m92fs._props.ammoCaliber = "Caliber9x18PM";
        m92fs._props.defAmmo = "57371eb62459776125652ac1";
		setLocale(m92fs, {
			name: "Beretta 92Mk 9x18pm pistol",
			shortName: "92Mk",
			description: "Beretta 92Mk 9x18pm pistol"
		});
        //apb pistol
        apb._props.BackgroundColor = "default";
		//PM pistol
        PM._props.BackgroundColor = "default";
        //pm mag 1
        PMmag1._props.Cartridges = [
            {
                "_id": "57487eee2459771f6c4d9724",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "5448c12b4bdc2d02308b456f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
							    "5c3df7d588a4501f290594e5",
							    "58864a4f2459770fcc257101",
							    "56d59d3ad2720bdb418b4577",
							    "5c925fa22e221601da359b7b",
							    "5a3c16fe86f77452b62de32a",
							    "5efb0e16aeb21837e749c7ff",
							    "5c0d56a986f774449d5de529",
							    "64b7bbb74b75259c590fa897",
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(PMmag1, {
			name: "PM 8-round magazine",
			shortName: "PM-8",
			description: "A 8-round standard Makarov Magazine"
		});
		//pm mag 2
		PMmag2._props.ExtraSizeDown = 0;
		PMmag2._props.Height = 1;
        PMmag2._props.Cartridges = [
            {
                "_id": "57487eee2459771f6c4d9724",
                "_max_count": 12,
                "_name": "cartridges",
                "_parent": "a10805748f12422327de49a8",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51",
                                "5efb0da7a29a85116f6ea05f",
							    "5c3df7d588a4501f290594e5",
							    "58864a4f2459770fcc257101",
							    "56d59d3ad2720bdb418b4577",
							    "5c925fa22e221601da359b7b",
							    "5a3c16fe86f77452b62de32a",
							    "5efb0e16aeb21837e749c7ff",
							    "5c0d56a986f774449d5de529",
							    "64b7bbb74b75259c590fa897",
                                "6851add2caf8415c3bb32142",
								"6851ab968c52422fbf785f59",
								"6851a9c7efa6d303c471beb2",
								"6851a7436b5a01959e6f54f9"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(PMmag2, {
			name: "PM 12-round extended magazine",
			shortName: "PM-12",
			description: "A 12-round extended Makarov Magazine"
		});
		//gmk mag 1
        gmkmag1._props.Cartridges = [
            {
                "_id": "63076701a987397c0816d21c",
                "_max_count": 21,
                "_name": "cartridges",
                "_parent": "63076701a987397c0816d21b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
        setLocale(gmkmag1, {
			name: "Khyber 21-round Glock Magazine",
			shortName: "GMk21",
			description: "A 21-round Khyber Glock Magazine for 9x18pm"
		});
		//gmk mag 2
        gmkmag2._props.Cartridges = [
            {
                "_id": "630767c37d50ff5e8a1ea71b",
                "_max_count": 33,
                "_name": "cartridges",
                "_parent": "630767c37d50ff5e8a1ea71a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "573718ba2459775a75491131",
                                "573719df2459775a626ccbc2",
                                "57371aab2459775a77142f22",
                                "57371b192459775a9f58a5e0",
                                "57371e4124597760ff7b25f1",
                                "57371eb62459776125652ac1",
                                "57371f8d24597761006c6a81",
                                "5737201124597760fc4431f1",
                                "5737207f24597760ff7b25f2",
                                "57371f2b24597761224311f1",
                                "573719762459775a626ccbc1",
                                "573720e02459776143012541",
                                "57372140245977611f70ee91",
                                "5737218f245977612125ba51"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(gmkmag2, {
			name: "Khyber 33 round Glock Magazine",
			shortName: "GMk33",
			description: "A 33-round Khyber Glock Magazine for 9x18pm"
		});
		//gmk pistol
		gmk._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.026,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "default",
		  "BaseMalfunctionChance": 0.1771,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0,
		  "Chambers": [
			{
			  "_id": "5b1fa9b25acfc40018633c09",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"573718ba2459775a75491131",
						"573719df2459775a626ccbc2",
						"57371aab2459775a77142f22",
						"57371b192459775a9f58a5e0",
						"57371e4124597760ff7b25f1",
						"57371eb62459776125652ac1",
						"57371f8d24597761006c6a81",
						"5737201124597760fc4431f1",
						"5737207f24597760ff7b25f2",
						"57371f2b24597761224311f1",
						"573719762459775a626ccbc1",
						"573720e02459776143012541",
						"57372140245977611f70ee91",
						"5737218f245977612125ba51"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 3.168,
		  "CoolFactorGunMods": 0.98,
		  "Description": "weapon_glock_17_9x19\n",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 90,
		  "ExamineExperience": 10,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1.7,
		  "HeatFactorGun": 1.06,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_glock_17_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 3100,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/glock18c/weapon_glock_glock_18c_gen3_9x19_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Rare",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.01,
		  "RecoilCategoryMultiplierHandRotation": 0.11,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.44,
			"z": -0.005
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 286,
		  "RecoilForceUp": 306,
		  "RecoilPosZMult": 0.6,
		  "RecoilReturnPathDampingHandRotation": 0.43,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 5,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 6,
		  "RecolDispersion": 8,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 128,
		  "RepairSpeed": 2,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_glock_17_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "5b1fa9b25acfc40018633c03",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5b1fa9ea5acfc40018633c0a",
						"5a6b5b8a8dc32e001207faf3",
						"5a6b5e468dc32e001207faf5",
						"5a6b60158dc32e000a31138b",
						"5a6b5f868dc32e000a311389",
						"5a6b5ed88dc32e000c52ec86"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5b1fa9b25acfc40018633c04",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a7b4960e899ef197b331a2d"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5b1fa9b25acfc40018633c05",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5b1faa0f5acfc40dc528aeb5",
						"615d8dbd290d254f5e6b2ed6",
						"5a6f5e048dc32e00094b97da",
						"5a9685b1a2750c0032157104",
						"5a6f5f078dc32e00094b97dd",
						"5a702d198dc32e000b452fc3",
						"5a7033908dc32e000a311392",
						"5a7afa25e899ef00135e31b0",
						"5a71e22f8dc32e00094b97f4",
						"5a71e4f48dc32e001207fb26"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5b1fa9b25acfc40018633c06",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "63076701a987397c0816d21b",
					  "630767c37d50ff5e8a1ea71a",
					  "0672adb8be2d7d5a552ab4f2"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5b1fa9b25acfc40018633c07",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_tactical",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a800961159bd4315e3a1657",
					  "5cc9c20cd7f00c001336c65d",
					  "5d2369418abbc306c62e0c80",
					  "5b07dd285acfc4001754240d",
					  "56def37dd2720bec348b456a",
					  "5a7b483fe899ef0016170d15",
					  "5a5f1ce64f39f90b401987bc",
					  "560d657b4bdc2da74d8b4572",
					  "5a7ad4af51dfba0013379717",
					  "5a7b4900e899ef197b331a2a",
					  "6272370ee4013c5d7e31f418",
					  "6272379924e29f06af4d5ecb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5b1fa9b25acfc40018633c08",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a7ad55551dfba0015068f42"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5d1c70e9d7ad1a7bb3348a16",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_stock",
			  "_parent": "5b1fa9b25acfc40018633c01",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5d1c702ad7ad1a632267f429"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.0005,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.001,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 3,
				  "CurveValueMultiply": 1.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": -0.7603065,
						"outTangent": -0.7603065,
						"time": 0.117663831,
						"value": -0.0116996691
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1836389,
						"value": -0.9177412
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.422360241,
						"value": 0.00573349
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.231,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber9x18PM",
		  "bEffDist": 50,
		  "bFirerate": 800,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "57371eb62459776125652ac1",
		  "defMagType": "63076701a987397c0816d21b",
		  "durabSpawnMax": 70,
		  "durabSpawnMin": 25,
		  "isBoltCatch": true,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 10,
		  "weapClass": "pistol",
		  "weapFireType": [
			"single",
			"fullauto"
		  ],
		  "weapUseType": "secondary"
		};
		setLocale(gmk, {
			name: "Khyber Glock Makarov Pistol",
			shortName: "GMk",
			description: "A Bootleg variant of the Khyber Glock chambered in 9x18pm"
		});
		//udav pistol
        udav._props.BackgroundColor = "yellow";
        udav._props.Chambers = [
            {
                "_id": "59f98b4986f7746f546d2cf3",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "59f98b4986f7746f546d2cef",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        udav._props.ammoCaliber = "Caliber762x25TT";
        udav._props.defAmmo = "5736026a245977644601dc61";
		setLocale(udav, {
			name: "CSIG QX-04 pistol",
			shortName: "QX-04",
			description: "CSIG QX-04 (CS/LP6) pistol"
		});
		//udav mag1
        udavmag._props.Cartridges = [
            {
                "_id": "59f99a7d86f7745b134aa97c",
                "_max_count": 18,
                "_name": "cartridges",
                "_parent": "59f99a7d86f7745b134aa97b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(udavmag, {
			name: "CSIG QX-04 magazine",
			shortName: "QX mag",
			description: "Standard CSIG QX-04 (CS/LP6) magazine"
		});
		//fnx pistol
        fnx._props.BackgroundColor = "yellow";
		fnx._props.Chambers = [
            {
                "_id": "68683915074e554fd4b7fe3b",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "6868377c7bb1c07772467ee7",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        fnx._props.ammoCaliber = "Caliber762x25TT";
        fnx._props.defAmmo = "5736026a245977644601dc61";
		fnx._props.weapFireType = [
            "single",
            "fullauto"
        ];
		fnx._props.bFirerate = 600;
		setLocale(fnx, {
			name: "Norinco NP762 pistol",
			shortName: "NP762",
			description: "Norinco NP762 features an odd 7.62x25mm Tokarev chambering"
		});
		//fnxmag mag1
        fnxmag._props.Cartridges = [
            {
                "_id": "68683cd8642520dc2dbd49c5",
                "_max_count": 18,
                "_name": "cartridges",
                "_parent": "686838eb0859ea2bd8e18c5f",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(fnxmag, {
			name: "Norinco NP762 magazine",
			shortName: "NP mag",
			description: "Norinco NP762 Magazine for 7.62x25mm"
		});
		//cz33 poistol---------------------------------------- Caliber762x25TT pistols
		cz33._props.BackgroundColor = "yellow";
        cz33._props.Chambers = [
            {
                "_id": "59f98b4986f7746f546d2cf3",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "59f98b4986f7746f546d2cef",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        cz33._props.ammoCaliber = "Caliber762x25TT";
        cz33._props.defAmmo = "5736026a245977644601dc61";
		setLocale(cz33, {
			name: "CZ-52 7.62x25TT pistol",
			shortName: "CZ-52",
			description: "A cz 52 pistol chamber for 7.62x25TT."
		});
		//cz33mag mag1
        cz33mag._props.Cartridges = [
            {
                "_id": "59f99a7d86f7745b134aa97c",
                "_max_count": 16,
                "_name": "cartridges",
                "_parent": "59f99a7d86f7745b134aa97b",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2",
                                "5ba26812d4351e003201fef1",
                                "5ba26835d4351e0035628ff5",
                                "5ba2678ad4351e44f824b344",
                                "5ba26844d4351e00334c9475",
                                "64b6979341772715af0f9c39",
								"5735ff5c245977640e39ba7e",
							    "573601b42459776410737435",
							    "573602322459776445391df1",
							    "5736026a245977644601dc61",
							    "573603562459776430731618",
							    "573603c924597764442bd9cb",
							    "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(cz33mag, {
			name: "CZ pistol magazine",
			shortName: "CZ mag.",
			description: "A cz double stacked pistol magazine"
		});
		//wilsonmag mag1
        wilsonmag._props.Cartridges = [
            {
                "_id": "5f3e77b26cda304dcc634059",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "5f3e77b26cda304dcc634057",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(wilsonmag, {
			name: "Tokarev m1911 magazine",
			description: "A Colt m1911 pistol magazine, converted to feed 7.62x25TT."
		});
		//m1911 pistol
        m1911._props.BackgroundColor = "yellow";
		m1911._props.Chambers = [
            {
                "_id": "5e81c3cbac2bb513793cdc7e",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5e81c3cbac2bb513793cdc75",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5735ff5c245977640e39ba7e",
                                "573601b42459776410737435",
                                "573602322459776445391df1",
                                "5736026a245977644601dc61",
                                "573603562459776430731618",
                                "573603c924597764442bd9cb",
                                "5735fdcd2459776445391d61"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        m1911._props.ammoCaliber = "Caliber762x25TT";
        m1911._props.defAmmo = "5736026a245977644601dc61";
		m1911._props.defMagType = "5f3e77b26cda304dcc634057";
        m1911._props.Slots = [
            {
			  "_id": "5e81c3cbac2bb513793cdc77",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_barrel",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81c519cb2b95385c177551",
					  "5f3e7801153b8571434a924c",
					  "5f3e77f59103d430b93f94c1"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e81c3cbac2bb513793cdc78",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81c6bf763d9f754677beff",
					  "5ef366938cef260c0642acad",
					  "626a9cb151cb5849f6002890",
					  "5f3e778efcd9b651187d7201"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e81c3cbac2bb513793cdc79",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_reciever",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81edc13397a21db957f6a1",
					  "5f3e7823ddc4f03b010e2045"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e81c3cbac2bb513793cdc7a",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "5f3e77b26cda304dcc634057"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			},
			{
			  "_id": "5e8206f4cb2b95385c17759c",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_trigger",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ef32e4d1c1fd62aea6a150d",
					  "5e81c6a2ac2bb513793cdc7f",
					  "5f3e772a670e2a7b01739a52"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e820703ac2bb513793cdd0d",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_hammer",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81c550763d9f754677befd",
					  "5f3e76d86cda304dcc634054",
					  "5ef35f46382a846010715a96",
					  "5ef35d2ac64c5d0dfc0571b0",
					  "5ef35bc243cb350a955a7ccd"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5e82070e763d9f754677bf93",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_catch",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5e81c539cb2b95385c177553",
					  "5f3e777688ca2d00ad199d25",
					  "5ef3553c43cb350a955a7ccb"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			},
			{
			  "_id": "5ef5d9bc22584f36a62bc2a6",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_000",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ef5d994dfbc9f3c660ded95"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "5ef5d9c76b0e105bd96c76db",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount_001",
			  "_parent": "5e81c3cbac2bb513793cdc75",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ef369b08cef260c0642acaf"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			}
        ];
		setLocale(m1911, {
			name: "Tokarev m1911 7.62x25TT",
			shortName: "TT-1911",
			description: "A Bootleg Colt m1911 pistol chamber 7.62x25TT."
		});
		//rev33 pistol
		rev33._id = "020020195195F95556000000";
		rev33._name = "weapon_chiappa_rhino_200ds_9x19";
		rev33._parent = "617f1ef5e8b54b0998387733";
		rev33._type = "Item";
		rev33._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.112,
		  "AimSensitivity": 0.65,
		  "AllowFeed": false,
		  "AllowJam": false,
		  "AllowMisfire": false,
		  "AllowOverheat": false,
		  "AllowSlide": false,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BaseMalfunctionChance": 0.1495,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.01,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": false,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.28,
		  "Chambers": [],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 1,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_chiappa_rhino_200ds_9x19",
		  "DeviationCurve": 2,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 0.7,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1,
		  "Ergonomics": 95,
		  "ExamineExperience": 4,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_chiappa_rhino_200ds_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 2800,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -1.8,
			"y": 1.8,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/rhino/weapon_chiappa_rhino_200ds_9x19_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 28,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Common",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.009,
		  "RecoilCategoryMultiplierHandRotation": 0.26,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.46,
			"z": -0.01
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 200,
		  "RecoilForceUp": 306,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.57,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 6.9,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 3,
		  "RecolDispersion": 10,
		  "ReloadMode": "InternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 70,
		  "RepairSpeed": 12,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_chiappa_rhino_200ds_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "624c2e8614da335f1e034d8e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "020020195195F95556000000",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "666a1b2e4f5e7b8a9c1d2e41"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "624c2e8614da335f1e034d8f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_front",
			  "_parent": "020020195195F95556000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f52454c58466fe122843b",
					  "619f4d304c58466fe1228437"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "624c2e8614da335f1e034d90",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "020020195195F95556000000",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f4ab2d25cbd424731fb95",
					  "619f4bffd25cbd424731fb97"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "Holster",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.001,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.003,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 3.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.103835426,
						"value": -0.9264997
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.456570446,
						"value": 0.151092529
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.5,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber762x25TT",
		  "bEffDist": 70,
		  "bFirerate": 30,
		  "bHearDist": 1,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5736026a245977644601dc61",
		  "defMagType": "666a1b2e4f5e7b8a9c1d2e41",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": false,
		  "shotgunDispersion": 20,
		  "weapClass": "pistol",
		  "weapFireType": [
			"doubleaction"
		  ],
		  "weapUseType": "pistol"
		};
		rev33._proto = "54491c4f4bdc2db1078b4568";
		setLocale(rev33, {
			name: "REVOLVER 7.62x25TT",
			shortName: "Rev.TT",
			description: "A simple revolver chambered in 7.62x25TT."
		});
        //rev33drum mag
        rev33drum._props = {
          "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": false,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "624c3074dbbd335e8e6becfb",
			  "_max_count": 6,
			  "_name": "cartridges",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [],
		  "Description": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -2,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 1,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": true,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 0,
		  "LootExperience": 5,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_rhino_chiappa_rhino_cylinder_9x33r_6.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": false,
		  "RarityPvE": "Not_exist",
		  "Recoil": 0,
		  "ReloadMagType": "InternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "SightingRange": 0,
		  "Slots": [
			{
			  "_id": "624c3074dbbd335e8e6becf5",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_000",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf6",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_001",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf7",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_002",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf8",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_003",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf9",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_004",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becfa",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_005",
			  "_parent": "666a1b2e4f5e7b8a9c1d2e41",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5735ff5c245977640e39ba7e",
						"573601b42459776410737435",
						"573602322459776445391df1",
						"5736026a245977644601dc61",
						"573603562459776430731618",
						"573603c924597764442bd9cb",
						"5735fdcd2459776445391d61"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "",
		  "Weight": 0.11,
		  "Width": 1,
		  "magAnimationIndex": 0
		};
		setLocale(rev33drum, {
			name: "Cylinder 7.62x25TT",
			shortName: "Cyl.TT",
			description: "A 6-round cylinder chambered for 5.7x28mm."
		});
		//fn57 pistol---------------------------------------- Caliber57x28 pistols
        fn57._props.BackgroundColor = "violet";
		fn57._props.weapFireType = [
            "single",
            "fullauto"
        ];
		fn57._props.bFirerate = 650;
		//ucp57 pistol
        ucp57._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.026,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "violet",
		  "BaseMalfunctionChance": 0.2277,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 7,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0,
		  "Chambers": [
			{
			  "_id": "68433c0a70667ee4948b6d28",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "68433b58a8f9a618b11082d4",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 4.032,
		  "CoolFactorGunMods": 0.98,
		  "Description": "weapon_fn_five_seven_57x28",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 79,
		  "ExamineExperience": 10,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1.815,
		  "HeatFactorGun": 1.06,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_fn_five_seven_57x28",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 3300,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "WeaponUCP/weapon_ucp_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Superrare",
		  "RecoilAngle": 90,
		  "RecoilCamera": 0.007,
		  "RecoilCategoryMultiplierHandRotation": 0.11,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.44,
			"z": -0.005
		  },
		  "RecoilDampingHandRotation": 0.79,
		  "RecoilForceBack": 228,
		  "RecoilForceUp": 259,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.41,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 7,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 7,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 93,
		  "RepairSpeed": 2,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_fn_five_seven_57x28",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
				"_id": "68433b91b91dcf55bfdfb046",
				"_mergeSlotWithChildren": false,
				"_name": "mod_magazine",
				"_parent": "68433b58a8f9a618b11082d4",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"68433b836de7d8ce99c642c6"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "6843749665f54b6005f341ec",
				"_mergeSlotWithChildren": false,
				"_name": "mod_barrel",
				"_parent": "68433b58a8f9a618b11082d4",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"6843749a0fba658861377651",
								"6843749dcc3ddb0f04d2455c"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": true
			},
			{
				"_id": "68437776da5a2e1a7bfc4add",
				"_mergeSlotWithChildren": false,
				"_name": "mod_pistol_grip",
				"_parent": "68433b58a8f9a618b11082d4",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"6843784a0370f6e229715c2b"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "684374b6e205d26d5587768e",
				"_mergeSlotWithChildren": false,
				"_name": "mod_sight_rear",
				"_parent": "68433b58a8f9a618b11082d4",
				"_props": {
					"filters": [
						{
							"AnimationIndex": -1,
							"Filter": [
								"684374b008d0b9c0aa535a62",
								"684374b3ba4ad4561eb645ca"
							]
						}
					]
				},
				"_proto": "55d30c394bdc2dae468b4577",
				"_required": false
			},
			{
				"_id": "68433ba053b3af07bb5aca1f",
				"_mergeSlotWithChildren": false,
				"_name": "mod_tactical",
				"_parent": "68433b58a8f9a618b11082d4",
				"_props": {
					"filters": [
						{
							"Filter": [
								"5a800961159bd4315e3a1657",
								"5cc9c20cd7f00c001336c65d",
								"5d2369418abbc306c62e0c80",
								"5b07dd285acfc4001754240d",
								"56def37dd2720bec348b456a",
								"5a7b483fe899ef0016170d15",
								"5a5f1ce64f39f90b401987bc",
								"560d657b4bdc2da74d8b4572",
								"6272370ee4013c5d7e31f418",
								"6272379924e29f06af4d5ecb",
								"684374be10b9487f8bd998cc"
							],
							"Shift": 0
						}
					]
				},
				"_proto": "55d30c4c4bdc2db4468b457e",
				"_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 8.45,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.0005,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.0015,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 3,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": -0.7603065,
						"outTangent": -0.7603065,
						"time": 0.117663831,
						"value": -0.0116996691
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1836389,
						"value": -0.9177412
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.422360241,
						"value": 0.00573349
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.398,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber57x28",
		  "bEffDist": 50,
		  "bFirerate": 30,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5cc80f8fe4a949033b0224a2",
		  "defMagType": "68433b836de7d8ce99c642c6",
		  "durabSpawnMax": 70,
		  "durabSpawnMin": 25,
		  "isBoltCatch": true,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 10,
		  "weapClass": "pistol",
		  "weapFireType": [
			"single"
		  ],
		  "weapUseType": "secondary"
		};
		setLocale(ucp57, {
			name: "UCP-57 5.7x28 pistol",
			shortName: "UCP-57",
			description: "A UCP, Machine converted to chamber 5.7x28mm."
		});
		//ucp mag1
        ucpmag._props.Cartridges = [
            {
                "_id": "5ba264f6d4351e0034777d54",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5ba264f6d4351e0034777d52",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2",
							    "5ba26812d4351e003201fef1",
							    "5ba26835d4351e0035628ff5",
							    "5ba2678ad4351e44f824b344",
							    "5ba26844d4351e00334c9475",
							    "64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(ucpmag, {
			name: "HK UCP 20-round magazine",
			shortName: "UCP mag.",
			description: "a 20-round magazine for HK UCP pistol"
		});
		//cz57 pistol
        cz57._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.026,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "violet",
		  "BaseMalfunctionChance": 0.2277,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.22,
		  "Chambers": [
			{
			  "_id": "59f98b4986f7746f546d2cf3",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "59f98b4986f7746f546d2cef",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5cc80f53e4a949000e1ea4f8",
					  "5cc86832d7f00c000d3a6e6c",
					  "5cc86840d7f00c002412c56c",
					  "5cc80f67e4a949035e43bbba",
					  "5cc80f38e4a949001152b560",
					  "5cc80f8fe4a949033b0224a2",
					  "5cc80f79e4a949033c7343b2"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 4.032,
		  "CoolFactorGunMods": 1.325848,
		  "Description": "weapon_tochmash_sr1mp_9x21",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 82,
		  "ExamineExperience": 10,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 2.525,
		  "HeatFactorGun": 1.032192,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_tochmash_sr1mp_9x21",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 3300,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/sr1mp/weapon_tochmash_sr1mp_9x21_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Rare",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.01,
		  "RecoilCategoryMultiplierHandRotation": 0.11,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.44,
			"z": -0.005
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 325,
		  "RecoilForceUp": 442,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.43,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 5,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 8,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 96,
		  "RepairSpeed": 3,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_tochmash_sr1mp_9x21",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "59f98b4986f7746f546d2cf0",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "59f98b4986f7746f546d2cef",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a27b281c4a28200741e1e52",
					  "5a27bad7c4a282000b15184b"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59f98b4986f7746f546d2cf1",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "59f98b4986f7746f546d2cef",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "59f99a7d86f7745b134aa97b"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0.1,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.0005,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.0015,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 3,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": -0.7603065,
						"outTangent": -0.7603065,
						"time": 0.117663831,
						"value": -0.0116996691
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1836389,
						"value": -0.9177412
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.422360241,
						"value": 0.00573349
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.79,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber57x28",
		  "bEffDist": 50,
		  "bFirerate": 30,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5cc80f8fe4a949033b0224a2",
		  "defMagType": "59f99a7d86f7745b134aa97b",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": true,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 10,
		  "weapClass": "pistol",
		  "weapFireType": [
			"single"
		  ],
		  "weapUseType": "secondary"
		};
		setLocale(cz57, {
			name: "CZ-57 5.7x28 pistol",
			shortName: "CZ-57",
			description: "A cz 52 pistol, Machine converted to chamber 5.7x28mm."
		});
		//tt57 pistol
		tt57._props.BackgroundColor = "violet";
        tt57._props.Chambers = [
            {
                "_id": "5b3b713c5acfc4330140bd92",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5b3b713c5acfc4330140bd8d",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        tt57._props.ammoCaliber = "Caliber57x28";
        tt57._props.defAmmo = "5cc80f8fe4a949033b0224a2";
		setLocale(tt57, {
			name: "TT-57 5.7x28 TT pistol (gold)",
			shortName: "TT-57",
			description: "A Tokarev TT-33 pistol, Machine converted to chamber 5.7x28mm."
		});
		//rev57 pistol
		rev57._id = "67f425638b8cbfdc0cd1b5f2";
		rev57._name = "weapon_chiappa_rhino_200ds_9x19";
		rev57._parent = "617f1ef5e8b54b0998387733";
		rev57._type = "Item";
		rev57._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.112,
		  "AimSensitivity": 0.65,
		  "AllowFeed": false,
		  "AllowJam": false,
		  "AllowMisfire": false,
		  "AllowOverheat": false,
		  "AllowSlide": false,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "violet",
		  "BaseMalfunctionChance": 0.1495,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.01,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": false,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.28,
		  "Chambers": [],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 1,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_chiappa_rhino_200ds_9x19",
		  "DeviationCurve": 2,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 0.7,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1,
		  "Ergonomics": 95,
		  "ExamineExperience": 4,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_chiappa_rhino_200ds_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 2800,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -1.8,
			"y": 1.8,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/rhino/weapon_chiappa_rhino_200ds_9x19_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 28,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Common",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.009,
		  "RecoilCategoryMultiplierHandRotation": 0.26,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.46,
			"z": -0.01
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 200,
		  "RecoilForceUp": 306,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.57,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 6.9,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 3,
		  "RecolDispersion": 10,
		  "ReloadMode": "InternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 70,
		  "RepairSpeed": 12,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_chiappa_rhino_200ds_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "624c2e8614da335f1e034d8e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "67f425638b8cbfdc0cd1b5f2",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "666a1b2d4f5e7b8a9c1d2e40"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "624c2e8614da335f1e034d8f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_front",
			  "_parent": "67f425638b8cbfdc0cd1b5f2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f52454c58466fe122843b",
					  "619f4d304c58466fe1228437"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "624c2e8614da335f1e034d90",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "67f425638b8cbfdc0cd1b5f2",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f4ab2d25cbd424731fb95",
					  "619f4bffd25cbd424731fb97"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "Holster",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.001,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.003,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 3.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.103835426,
						"value": -0.9264997
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.456570446,
						"value": 0.151092529
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.5,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber57x28",
		  "bEffDist": 70,
		  "bFirerate": 30,
		  "bHearDist": 1,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5cc80f8fe4a949033b0224a2",
		  "defMagType": "666a1b2d4f5e7b8a9c1d2e40",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": false,
		  "shotgunDispersion": 20,
		  "weapClass": "pistol",
		  "weapFireType": [
			"doubleaction"
		  ],
		  "weapUseType": "pistol"
		};
		rev57._proto = "54491c4f4bdc2db1078b4568";
		setLocale(rev57, {
			name: "REVOLVER 5.7x28",
			shortName: "Rev.57",
			description: "A simple revolver chambered in 5.7x28mm."
		});
        //rev57drum mag
		setLocale(rev57drum, {
			name: "Cylinder 5.7x28",
			shortName: "Cyl.57",
			description: "A 6-round cylinder chambered for 5.7x28mm."
		});
        rev57drum._props = {
          "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": false,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "624c3074dbbd335e8e6becfb",
			  "_max_count": 6,
			  "_name": "cartridges",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [],
		  "Description": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -2,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 1,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": true,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 0,
		  "LootExperience": 5,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_rhino_chiappa_rhino_cylinder_9x33r_6.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": false,
		  "RarityPvE": "Not_exist",
		  "Recoil": 0,
		  "ReloadMagType": "InternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "SightingRange": 0,
		  "Slots": [
			{
			  "_id": "624c3074dbbd335e8e6becf5",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_000",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf6",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_001",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf7",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_002",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf8",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_003",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf9",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_004",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becfa",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_005",
			  "_parent": "666a1b2d4f5e7b8a9c1d2e40",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5cc80f53e4a949000e1ea4f8",
						"5cc86832d7f00c000d3a6e6c",
						"5cc86840d7f00c002412c56c",
						"5cc80f67e4a949035e43bbba",
						"5cc80f38e4a949001152b560",
						"5cc80f8fe4a949033b0224a2",
						"5cc80f79e4a949033c7343b2"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "",
		  "Weight": 0.11,
		  "Width": 1,
		  "magAnimationIndex": 0
		};
		//fn46 pistol---------------------------------------- Caliber46x30 pistols
        fn46._props.BackgroundColor = "green";
        fn46._props.Chambers = [
            {
                "_id": "5d3eb3b0a4b93615055e84d9",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5d3eb3b0a4b93615055e84d2",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5ba26812d4351e003201fef1",
                                "5ba26835d4351e0035628ff5",
                                "5ba2678ad4351e44f824b344",
                                "5ba26844d4351e00334c9475",
                                "64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        fn46._props.ammoCaliber = "Caliber46x30";
        fn46._props.defAmmo = "5ba2678ad4351e44f824b344";
		fn46._props.weapFireType = [
            "single",
            "fullauto"
        ];
		fn46._props.bFirerate = 700;
		setLocale(fn46, {
			name: "FN-46 4.6X30 pistol",
			shortName: "FN-46",
			description: "An FN-57 pistol, Machine converted to chamber 4.6X30mm and shoot fullauto."
		});
		//fnmag mag1
        fnmag._props.Cartridges = [
            {
                "_id": "5d3eb5eca4b9363b1f22f8e6",
                "_max_count": 20,
                "_name": "cartridges",
                "_parent": "5d3eb5eca4b9363b1f22f8e4",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2",
                                "5ba26812d4351e003201fef1",
                                "5ba26835d4351e0035628ff5",
                                "5ba2678ad4351e44f824b344",
                                "5ba26844d4351e00334c9475",
                                "64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(fnmag, {
			name: "FN 20-round magazine",
			shortName: "FN Mag",
			description: "A standard FN 20-round magazine."
		});
		// ucp pistol
		ucp._props.BackgroundColor = "green";
		//cz46 pistol
		cz46._parent = "5447b5cf4bdc2d65278b4567";
        cz46._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.026,
		  "AimSensitivity": 0.65,
		  "AllowFeed": true,
		  "AllowJam": true,
		  "AllowMisfire": true,
		  "AllowOverheat": true,
		  "AllowSlide": true,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "green",
		  "BaseMalfunctionChance": 0.2277,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.1,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.22,
		  "Chambers": [
			{
			  "_id": "59f98b4986f7746f546d2cf3",
			  "_mergeSlotWithChildren": false,
			  "_name": "patron_in_weapon",
			  "_parent": "59f98b4986f7746f546d2cef",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5ba26812d4351e003201fef1",
                      "5ba26835d4351e0035628ff5",
                      "5ba2678ad4351e44f824b344",
                      "5ba26844d4351e00334c9475",
                      "64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 4.032,
		  "CoolFactorGunMods": 1.325848,
		  "Description": "weapon_tochmash_sr1mp_9x21",
		  "DeviationCurve": 2.25,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 1.5,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1.15,
		  "Ergonomics": 82,
		  "ExamineExperience": 10,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 2.525,
		  "HeatFactorGun": 1.032192,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 10,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_tochmash_sr1mp_9x21",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 3300,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -2,
			"y": 2,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/sr1mp/weapon_tochmash_sr1mp_9x21_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 30,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Rare",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.01,
		  "RecoilCategoryMultiplierHandRotation": 0.11,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.44,
			"z": -0.005
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 325,
		  "RecoilForceUp": 442,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.43,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 5,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 4,
		  "RecolDispersion": 8,
		  "ReloadMode": "ExternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 96,
		  "RepairSpeed": 3,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_tochmash_sr1mp_9x21",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "59f98b4986f7746f546d2cf0",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_mount",
			  "_parent": "59f98b4986f7746f546d2cef",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "5a27b281c4a28200741e1e52",
					  "5a27bad7c4a282000b15184b"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "59f98b4986f7746f546d2cf1",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "59f98b4986f7746f546d2cef",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": -1,
					"Filter": [
					  "59f99a7d86f7745b134aa97b"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0.1,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.0005,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.0015,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 3,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": -0.7603065,
						"outTangent": -0.7603065,
						"time": 0.117663831,
						"value": -0.0116996691
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1836389,
						"value": -0.9177412
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.422360241,
						"value": 0.00573349
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.79,
		  "Width": 2,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber46x30",
		  "bEffDist": 50,
		  "bFirerate": 30,
		  "bHearDist": 80,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5ba2678ad4351e44f824b344",
		  "defMagType": "59f99a7d86f7745b134aa97b",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": true,
		  "isChamberLoad": true,
		  "isFastReload": true,
		  "shotgunDispersion": 10,
		  "weapClass": "pistol",
		  "weapFireType": [
			"single"
		  ],
		  "weapUseType": "secondary"
		};
		setLocale(cz46, {
			name: "CZ-46 4.6X30 pistol",
			shortName: "CZ-46",
			description: "A cz 52 pistol, Machine converted to chamber 4.6X30mm."
		});
		//tt46 pistol
        tt46._props.BackgroundColor = "green";
        tt46._props.Chambers = [
            {
                "_id": "5b3b713c5acfc4330140bd92",
                "_mergeSlotWithChildren": false,
                "_name": "patron_in_weapon",
                "_parent": "5b3b713c5acfc4330140bd8d",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5ba26812d4351e003201fef1",
                                "5ba26835d4351e0035628ff5",
                                "5ba2678ad4351e44f824b344",
                                "5ba26844d4351e00334c9475",
                                "64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "55d4af244bdc2d962f8b4571",
                "_required": false
            }
        ];
        tt46._props.ammoCaliber = "Caliber46x30";
        tt46._props.defAmmo = "5ba2678ad4351e44f824b344";
		setLocale(tt46, {
			name: "TT-46 4.6X30 TT pistol (gold)",
			shortName: "TT-46",
			description: "A Tokarev TT-33 pistol, Machine converted to chamber 4.6X30mm."
		});
		//ttmag mag1
        ttmag._props.Cartridges = [
            {
                "_id": "574880e12459771f643ff53a",
                "_max_count": 8,
                "_name": "cartridges",
                "_parent": "571a29dc2459771fb2755a6a",
                "_props": {
                    "filters": [
                        {
                            "Filter": [
                                "5cc80f53e4a949000e1ea4f8",
                                "5cc86832d7f00c000d3a6e6c",
                                "5cc86840d7f00c002412c56c",
                                "5cc80f67e4a949035e43bbba",
                                "5cc80f38e4a949001152b560",
                                "5cc80f8fe4a949033b0224a2",
                                "5cc80f79e4a949033c7343b2",
                                "5ba26812d4351e003201fef1",
                                "5ba26835d4351e0035628ff5",
                                "5ba2678ad4351e44f824b344",
                                "5ba26844d4351e00334c9475",
                                "64b6979341772715af0f9c39"
                            ]
                        }
                    ]
                },
                "_proto": "5748538b2459770af276a261"
            }
        ];
		setLocale(ttmag, {
			name: "A tt-105 8-Round magazine",
		});
		//rev46 pistol
		rev46._id = "66839591f4d0cba7b041b2af";
		rev46._name = "weapon_chiappa_rhino_200ds_9x19";
		rev46._parent = "617f1ef5e8b54b0998387733";
		rev46._type = "Item";
		rev46._props = {
		  "AdjustCollimatorsToTrajectory": false,
		  "AimPlane": 0.112,
		  "AimSensitivity": 0.65,
		  "AllowFeed": false,
		  "AllowJam": false,
		  "AllowMisfire": false,
		  "AllowOverheat": false,
		  "AllowSlide": false,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "green",
		  "BaseMalfunctionChance": 0.1495,
		  "BoltAction": false,
		  "BurstShotsCount": 3,
		  "CameraSnap": 3.5,
		  "CameraToWeaponAngleSpeedRange": {
			"x": 0.1,
			"y": 0.2,
			"z": 0
		  },
		  "CameraToWeaponAngleStep": 0.01,
		  "CanPutIntoDuringTheRaid": true,
		  "CanQueueSecondShot": false,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "CenterOfImpact": 0.28,
		  "Chambers": [],
		  "CompactHandling": false,
		  "ConflictingItems": [],
		  "CoolFactorGun": 1,
		  "CoolFactorGunMods": 1,
		  "Description": "weapon_chiappa_rhino_200ds_9x19",
		  "DeviationCurve": 2,
		  "DeviationMax": 11,
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenalty": 0.7,
		  "DropSoundType": "Pistol",
		  "Durability": 100,
		  "DurabilityBurnRatio": 1,
		  "Ergonomics": 95,
		  "ExamineExperience": 4,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "Foldable": false,
		  "FoldedSlot": "",
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HeatFactorByShot": 1,
		  "HeatFactorGun": 1,
		  "Height": 1,
		  "HideEntrails": false,
		  "HipAccuracyRestorationDelay": 0.2,
		  "HipAccuracyRestorationSpeed": 7,
		  "HipInnaccuracyGain": 0.16,
		  "InsuranceDisabled": false,
		  "IronSightRange": 25,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsBeltMachineGun": false,
		  "IsFlareGun": false,
		  "IsGrenadeLauncher": false,
		  "IsLockedafterEquip": false,
		  "IsOneoff": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsStationaryWeapon": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "weap_pistol",
		  "LootExperience": 5,
		  "ManualBoltCatch": false,
		  "MaxDurability": 100,
		  "MaxRepairDegradation": 0.04,
		  "MaxRepairKitDegradation": 0.035,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "MinRepairDegradation": 0,
		  "MinRepairKitDegradation": 0,
		  "MountCameraSnapMultiplier": 3,
		  "MountHorizontalRecoilMultiplier": 0.6,
		  "MountReturnSpeedHandMultiplier": 1,
		  "MountVerticalRecoilMultiplier": 0.85,
		  "MountingHorizontalOutOfBreathMultiplier": 0.4,
		  "MountingPosition": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "MountingVerticalOutOfBreathMultiplier": 0.8,
		  "MustBoltBeOpennedForExternalReload": false,
		  "MustBoltBeOpennedForInternalReload": false,
		  "Name": "weapon_chiappa_rhino_200ds_9x19",
		  "NoFiremodeOnBoltcatch": false,
		  "NotShownInSlot": false,
		  "OperatingResource": 2800,
		  "PostRecoilHorizontalRangeHandRotation": {
			"x": -1.8,
			"y": 1.8,
			"z": 0
		  },
		  "PostRecoilVerticalRangeHandRotation": {
			"x": -1.1,
			"y": 0,
			"z": 0
		  },
		  "Prefab": {
			"path": "assets/content/weapons/rhino/weapon_chiappa_rhino_200ds_9x19_container.bundle",
			"rcid": ""
		  },
		  "ProgressRecoilAngleOnStable": {
			"x": 0,
			"y": 28,
			"z": 0
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RarityPvE": "Common",
		  "RecoilAngle": 85,
		  "RecoilCamera": 0.009,
		  "RecoilCategoryMultiplierHandRotation": 0.26,
		  "RecoilCenter": {
			"x": 0,
			"y": -0.46,
			"z": -0.01
		  },
		  "RecoilDampingHandRotation": 0.8,
		  "RecoilForceBack": 200,
		  "RecoilForceUp": 306,
		  "RecoilPosZMult": 1,
		  "RecoilReturnPathDampingHandRotation": 0.57,
		  "RecoilReturnPathOffsetHandRotation": 0.01,
		  "RecoilReturnSpeedHandRotation": 6.9,
		  "RecoilStableAngleIncreaseStep": 2.5,
		  "RecoilStableIndexShot": 3,
		  "RecolDispersion": 10,
		  "ReloadMode": "InternalMagazine",
		  "RepairComplexity": 0,
		  "RepairCost": 70,
		  "RepairSpeed": 12,
		  "Retractable": false,
		  "RotationCenter": {
			"x": 0,
			"y": 0,
			"z": 0
		  },
		  "RotationCenterNoStock": {
			"x": 0,
			"y": -0.45,
			"z": -0.05
		  },
		  "ShortName": "weapon_chiappa_rhino_200ds_9x19",
		  "ShotsGroupSettings": [
			{
			  "EndShotIndex": 99,
			  "ShotRecoilPositionStrength": {
				"x": 0,
				"y": 0,
				"z": 0
			  },
			  "ShotRecoilRadianRange": {
				"x": -20,
				"y": 20,
				"z": 0
			  },
			  "ShotRecoilRotationStrength": {
				"x": 0,
				"y": 2,
				"z": 0
			  },
			  "StartShotIndex": 4
			}
		  ],
		  "SightingRange": 100,
		  "SingleFireRate": 450,
		  "SizeReduceRight": 0,
		  "Slots": [
			{
			  "_id": "624c2e8614da335f1e034d8e",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_magazine",
			  "_parent": "66839591f4d0cba7b041b2af",
			  "_props": {
				"filters": [
				  {
					"AnimationIndex": 0,
					"Filter": [
					  "666a1b2c4f5e7b8a9c1d2e3f"
					]
				  }
				]
			  },
			  "_proto": "55d30c394bdc2dae468b4577",
			  "_required": true
			},
			{
			  "_id": "624c2e8614da335f1e034d8f",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_sight_front",
			  "_parent": "66839591f4d0cba7b041b2af",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f52454c58466fe122843b",
					  "619f4d304c58466fe1228437"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": false
			},
			{
			  "_id": "624c2e8614da335f1e034d90",
			  "_mergeSlotWithChildren": false,
			  "_name": "mod_pistol_grip",
			  "_parent": "66839591f4d0cba7b041b2af",
			  "_props": {
				"filters": [
				  {
					"Filter": [
					  "619f4ab2d25cbd424731fb95",
					  "619f4bffd25cbd424731fb97"
					],
					"Shift": 0
				  }
				]
			  },
			  "_proto": "55d30c4c4bdc2db4468b457e",
			  "_required": true
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TacticalReloadFixation": 0.95,
		  "TacticalReloadStiffnes": {
			"x": 0.95,
			"y": 0.33,
			"z": 0.95
		  },
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "Holster",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "WeaponRecoilSettings": {
			"Enable": true,
			"Values": [
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Y",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 2,
				  "CurveValueMultiply": 3,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0.001,
				  "CurveTimeMultiply": 0.4,
				  "CurveValueMultiply": 0.003,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.1,
						"value": 2
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.3,
						"value": -0.75
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsPosition"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "Z",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 0.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.08208618,
						"value": 0.00424194336
					  },
					  {
						"inTangent": -15.3991489,
						"outTangent": -15.3991489,
						"time": 0.238110363,
						"value": 1.5619812
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  },
			  {
				"Enable": true,
				"Process": {
				  "ComponentType": "X",
				  "CurveAimingValueMultiply": 0,
				  "CurveTimeMultiply": 1,
				  "CurveValueMultiply": 3.5,
				  "TransformationCurve": {
					"Keys": [
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0,
						"value": 0
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.103835426,
						"value": -0.9264997
					  },
					  {
						"inTangent": 0,
						"outTangent": 0,
						"time": 0.456570446,
						"value": 0.151092529
					  },
					  {
						"inTangent": -0.0350074545,
						"outTangent": -0.0350074545,
						"time": 1,
						"value": 0
					  }
					]
				  }
				},
				"Target": "HandsRotation"
			  }
			]
		  },
		  "Weight": 0.5,
		  "Width": 1,
		  "WithAnimatorAiming": false,
		  "ammoCaliber": "Caliber46x30",
		  "bEffDist": 70,
		  "bFirerate": 30,
		  "bHearDist": 1,
		  "blockLeftStance": false,
		  "chamberAmmoCount": 1,
		  "defAmmo": "5ba2678ad4351e44f824b344",
		  "defMagType": "666a1b2c4f5e7b8a9c1d2e3f",
		  "durabSpawnMax": 75,
		  "durabSpawnMin": 25,
		  "isBoltCatch": false,
		  "isChamberLoad": true,
		  "isFastReload": false,
		  "shotgunDispersion": 20,
		  "weapClass": "pistol",
		  "weapFireType": [
			"doubleaction"
		  ],
		  "weapUseType": "pistol"
		};
		setLocale(rev46, {
			name: "REVOLVER 4.6X30",
			shortName: "Rev.46",
			description: "A simple revolver chambered in 4.6x30."
		});
        //rev46drum mag
		setLocale(rev46drum, {
			name: "Cylinder 4.6X30",
			shortName: "Cyl.46",
			description: "A 6-round cylinder chambered for 4.6x30."
		});
        rev46drum._props = {
          "Accuracy": 0,
		  "AnimationVariantsNumber": 0,
		  "BackgroundColor": "yellow",
		  "BeltMagazineRefreshCount": 0,
		  "BlocksCollapsible": false,
		  "BlocksFolding": false,
		  "CanAdmin": false,
		  "CanFast": false,
		  "CanHit": false,
		  "CanPutIntoDuringTheRaid": true,
		  "CanRequireOnRagfair": false,
		  "CanSellOnRagfair": true,
		  "CantRemoveFromSlotsDuringRaid": [],
		  "Cartridges": [
			{
			  "_id": "624c3074dbbd335e8e6becfb",
			  "_max_count": 6,
			  "_name": "cartridges",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					]
				  }
				]
			  },
			  "_proto": "5748538b2459770af276a261"
			}
		  ],
		  "CheckOverride": 0,
		  "CheckTimeModifier": 0,
		  "ConflictingItems": [],
		  "Description": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "DiscardLimit": -1,
		  "DiscardingBlock": false,
		  "DoubleActionAccuracyPenaltyMult": 1,
		  "DropSoundType": "None",
		  "Durability": 100,
		  "EffectiveDistance": 0,
		  "Ergonomics": -2,
		  "ExamineExperience": 2,
		  "ExamineTime": 1,
		  "ExaminedByDefault": true,
		  "ExtraSizeDown": 0,
		  "ExtraSizeForceAdd": false,
		  "ExtraSizeLeft": 0,
		  "ExtraSizeRight": 0,
		  "ExtraSizeUp": 0,
		  "ForbidMissingVitalParts": false,
		  "ForbidNonEmptyContainers": false,
		  "Grids": [],
		  "HasShoulderContact": false,
		  "Height": 1,
		  "HideEntrails": false,
		  "InsuranceDisabled": false,
		  "IsAlwaysAvailableForInsurance": false,
		  "IsAnimated": true,
		  "IsLockedafterEquip": false,
		  "IsMagazineForStationaryWeapon": false,
		  "IsSecretExitRequirement": false,
		  "IsSpecialSlotOnly": false,
		  "IsUnbuyable": false,
		  "IsUndiscardable": false,
		  "IsUngivable": false,
		  "IsUnremovable": false,
		  "IsUnsaleable": false,
		  "ItemSound": "magazine_metal",
		  "LoadUnloadModifier": 0,
		  "LootExperience": 5,
		  "Loudness": 0,
		  "MagazineWithBelt": false,
		  "MalfunctionChance": 0,
		  "MergesWithChildren": true,
		  "MetascoreGroup": "Firepower",
		  "Name": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "NotShownInSlot": false,
		  "Prefab": {
			"path": "assets/content/items/mods/magazines/mag_rhino_chiappa_rhino_cylinder_9x33r_6.bundle",
			"rcid": ""
		  },
		  "QuestItem": false,
		  "QuestStashMaxCount": 0,
		  "RagFairCommissionModifier": 1,
		  "RaidModdable": false,
		  "RarityPvE": "Not_exist",
		  "Recoil": 0,
		  "ReloadMagType": "InternalMagazine",
		  "RepairCost": 0,
		  "RepairSpeed": 0,
		  "ShortName": "mag_rhino_chiappa_rhino_cylinder_9x19",
		  "SightingRange": 0,
		  "Slots": [
			{
			  "_id": "624c3074dbbd335e8e6becf5",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_000",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf6",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_001",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf7",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_002",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf8",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_003",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becf9",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_004",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			},
			{
			  "_id": "624c3074dbbd335e8e6becfa",
			  "_mergeSlotWithChildren": false,
			  "_name": "camora_005",
			  "_parent": "624c3074dbbd335e8e6becf3",
			  "_props": {
				"filters": [
				  {
					"Filter": [
						"5ba26812d4351e003201fef1",
						"5ba26835d4351e0035628ff5",
						"5ba2678ad4351e44f824b344",
						"5ba26844d4351e00334c9475",
						"64b6979341772715af0f9c39"
					],
					"MaxStackCount": 1
				  }
				]
			  },
			  "_proto": "55d4af244bdc2d962f8b4571",
			  "_required": false
			}
		  ],
		  "StackMaxSize": 1,
		  "StackObjectsCount": 1,
		  "TagColor": 0,
		  "TagName": "",
		  "ToolModdable": false,
		  "UniqueAnimationModID": 0,
		  "Unlootable": false,
		  "UnlootableFromSide": [],
		  "UnlootableFromSlot": "FirstPrimaryWeapon",
		  "UsePrefab": {
			"path": "",
			"rcid": ""
		  },
		  "Velocity": 0,
		  "VisibleAmmoRangesString": "",
		  "Weight": 0.11,
		  "Width": 1,
		  "magAnimationIndex": 0
		};
    }
}
module.exports = { mod: new Mod() };
//# sourceMappingURL=mod.js.map