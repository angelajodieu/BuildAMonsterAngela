class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;

        this.armRightX = this.bodyX + 80;
        this.armRightY = this.bodyY + 60;
        
        this.armLeftX = this.bodyX - 80;
        this.armLeftY = this.bodyY + 60;

        this.eyeRightX = this.bodyX + 30;
        this.eyeRighty = this.bodyY - 40;

        this.eyeLeftX = this.bodyX - 30;
        this.eyeLeftY = this.bodyY - 40;

        this.legRightX = this.bodyX + 50;
        this.legRightY = this.bodyY + 150;

        this.legLeftX = this.bodyX - 50;
        this.legLeftY = this.bodyY + 150;

        this.mouthX = this.bodyX - 10;
        this.mouthY = this.bodyY + 30;

        this.hornRightX = this.bodyX + 40;
        this.hornRightY = this.bodyY - 100;

        this.hornLeftX = this.bodyX - 40;
        this.hornLeftY = this.bodyY - 100;
        
        this.aKey = null;
        this.dKey = null;
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenF.png");

        my.sprite.armR = this.add.sprite(this.armRightX, this.armRightY, "monsterParts", "arm_yellowE.png");
        my.sprite.armL = this.add.sprite(this.armLeftX, this.armLeftY, "monsterParts", "arm_yellowE.png");
        my.sprite.armL.flipX = true;

        my.sprite.eyeR = this.add.sprite(this.eyeRightX, this.eyeRightY, "monsterParts", "eye_blue.png");
        my.sprite.eyeL = this.add.sprite(this.eyeLeftX, this.eyeLeftY, "monsterParts", "eye_dead.png");

        my.sprite.legR = this.add.sprite(this.legRightX, this.legRightY, "monsterParts", "leg_whiteD.png");
        my.sprite.legL = this.add.sprite(this.legLeftX, this.legLeftY, "monsterParts", "leg_whiteD.png");
        my.sprite.legL.flipX = true;

        my.sprite.mouth = this.add.sprite(this.mouthX, this.mouthY, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangs = this.add.sprite(this.mouthX, this.mouthY, "monsterParts", "mouthB.png");
        my.sprite.fangs.visible = false;

        my.sprite.headStuffR = this.add.sprite(this.hornRightX, this.hornRightY, "monsterParts", "detail_red_horn_large.png");
        my.sprite.headStuffL = this.add.sprite(this.hornLeftX, this.hornLeftY, "monsterParts", "detail_red_horn_large.png");
        my.sprite.headStuffL.flipX = true;

        let sKey = this.input.keyboard.addKey("S");
        let fKey = this.input.keyboard.addKey("F");

        sKey.on('down', (key, event) =>{
            my.sprite.mouth.visible = true;
            my.sprite.fangs.visible = false;
        });

        fKey.on('down', (key, event) =>{
            my.sprite.mouth.visible = false;
            my.sprite.fangs.visible = true;
        });

        this.aKey = this.input.keyboard.addKey("A");
        this.dKey = this.input.keyboard.addKey("D");
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability
        if(this.aKey.isDown){
            for(const bodyPart in my.sprite){
                this.my.sprite[bodyPart].x -= 3;
            }
        }
        if(this.dKey.isDown){
            for(const bodyPart in my.sprite){
                this.my.sprite[bodyPart].x += 3;
            }
        }
    }
}