import { Technique, TechniqueCategory, PriorityLevel } from '../types'
import { MODES } from '../constants/modes'

export class TechniqueManager {
  private techniques: Technique[] = []
  private isInitialized: boolean = false

  async init(): Promise<void> {
    this.loadTechniques()
    this.isInitialized = true
  }

  private loadTechniques(): void {
      this.techniques = [
          // Punches

          { name: 'Left Uppercot', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'smol-makat-snukeret.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Uppercot', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-makat-snukeret.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Hook', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-magal-la-rosh.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Hook', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-magal-la-rosh.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          { name: 'Left Straight Punch', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-egrof-lefanim.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Straight Punch', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-egrof-lefanim.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
        
          { name: 'Head Left Right', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'rosh-smol-yamin.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

//Strikes
          { name: 'Palm Heel Left-Right-Left', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'Makat-pisat-yad-smol-yamin-smol-lefanim.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Head Left Palm Heel Strike', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-makat-pisat-kaf-yad-le-panim.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Head Right Palm Heel Strike', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-makat-pisat-kaf-yad-le-panim.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Back Fist', expertiseLevel: 'orange',  modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'smol-makt-gav-yad-be-hatslafa.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Back Fist', expertiseLevel: 'orange', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-makt-gav-yad-be-hatslafa.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Back Fist.Rotational Motion', expertiseLevel: 'orange',  modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'smol-makat-gav-yad-be-hatslafa-be-sivuv.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Back Fist. Rotational Motion', expertiseLevel: 'orange', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-makat-gav-yad-be-hatslafa-be-sivuv.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Hammer Strike From The side', expertiseLevel: 'orange', modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'smol-makat-patish-me-hatsad.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Rigth Hammer Strike From The Side', expertiseLevel: 'orange', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-makat-patish-me-hatsad.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          // { name: 'Cross Body Punch', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          // { name: 'Hook Punch', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          // { name: 'Uppercut Punch', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Punches', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          // // Strikes
          // { name: 'Palm Heel Strike', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
          // { name: 'Hammer Fist', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          // { name: 'Elbow Strike', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          // { name: 'Eye Strike', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Strikes', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          // { name: 'Knife Hand Strike', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Strikes', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },



          //Elbows

          { name: 'Left Elbow Strike Against Group Of People', expertiseLevel: 'green', modes: [MODES.PERFORMING], file: 'smol-makat-marpek-neged-kvutsa.wav', category: 'Elbow Strike', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Elbow Strike Against Group Of People', expertiseLevel: 'green', modes: [MODES.PERFORMING], file: 'yamin-makat-marpek-neged-kvutsa.wav', category: 'Elbow Strike', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Bocking Way By Group Of People', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'hasimat-dereh-al-yadei-kvutsat-anashim.wav', category: 'Elbow Strike', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },


          // Kicks

          { name: 'Right Jumping Double Roundhouse Kick', expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-magal-kfula-be-nitur.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Jumping Double Roundhouse Kick', expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-kfula-be-nitur.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          { name: 'Right Jumping Roundhouse Kick', expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-magal-be-nitur.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Jumping Roundhouse Kick', expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-be-nitur.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          { name: 'Right Side Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-tatsad.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Side Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-latsad.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Knee Front Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-bereh-milafanim.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Knee Front Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-bereh-milefanim.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Left High Front Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-regila-gvoa.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right High Front Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-regila-gvoa.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Middle Front Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-regila-la-guf.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Middle Front Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-regila-la-guf.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },
          { name: 'Right Round Kick High ', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-magal-gvoa.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Round Kick High ', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-gvoa.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Low Kick ', expertiseLevel: 'yellow',  modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'yamin-beitat-magal-hitsonit-nemuha.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HIP', side: 'RIGHT' },
          { name: 'Left Low Kick ', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-nitsonit-nemuha.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HIP', side: 'LEFT' },
          
          

          //Defence from kicks
          { name: 'Left Slipping Against Front Kick In Dead Zone', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-agana-neged-beita-regila-tsad-met.wav', category: 'Slip', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Left Slipping Against Front Kick In Live Zone', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-agana-neged-beita-regila-tsad-hay.wav', category: 'Slip', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Slipping Against Front Kick In Live Zone', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-agana-neged-beita-regila-tsad-hay.wav', category: 'Slip', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },

          { name: 'Left Internal Defence Against Round Kick - Side Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagana-pnimit-neged-magal-1.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Round Kick - Side Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagana-pnimit-neged-magal-1.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },


          { name: 'Left Internal Defence Against Front Kick To Chin', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagana-pnimit-neged-beita-le-santer.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Internal Defence Against Front Kick To Chin', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-pnimit-neged-beita-le-santer.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },



          { name: 'Left Internal Defence Against Round Kick - Back Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagana-pnimit-neged-magal-2.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Round Kick - Back Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagana-pnimit-neged-magal-2.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left Internal Defence Against Side Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-agan-pnimit-neged-beita-le-tsad.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Side Kick - Back Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-agan-pnimit-neged-beita-le-tsad.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },

          { name: 'Left External Defence Against Front Kick. Break Through', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagana-hitsonit-neged-beita-regila-pritsa.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right External Defence Against Front Kick. Break Through', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-hitsonit-neged-beita-regila-pritsa.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },


          { name: 'Left Internal Defence Against Front Kick - Leg Sweep', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagana-hitsonit-neged-beita-regila-gziza.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Front Kick - Leg Sweep', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-hitsonit-neged-beita-regila-gziza.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left External Defence Against Front Kick - Short Sweep', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagana-hitsonit-neged-beita-regila-tatua.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Front Kick - Short Sweep', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-hitsonit-neged-beita-regila-tatua.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left Defence From The Round House Kick. Break Through', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagan-neged-beitat-magal-pritsa.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Defence From The Round House Kick. Break Through', expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagan-neged-beitat-magal-pritsa.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left External Defence Afainst The Round House Kick - Leg Sweep',expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagana-hitsonit-neged-beitat-magal-lefanim-gziza.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right External Defence Against The Round House Kick - Leg Sweep',expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-hitsonit-neged-beitat-magal-lefanim-gziza.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          { name: 'Left External Defence Afainst The Round House Kick - Short Sweep', expertiseLevel: 'brown',modes: [MODES.PERFORMING], file: 'smol-hagana-hitsonit-neged-magal-lefanim-taatua.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right External Defence Against The Round House Kick - Short Sweep',expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-hitsonit-neged-magal-lefanim-taatua.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },


          { name: 'Left Defence From The Back Round House Kick. Break Through',expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'smol-hagana-neged-beitat-magal-leahor-pritsa.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Defence From The Back Round House Kick. Break Through',expertiseLevel: 'brown', modes: [MODES.PERFORMING], file: 'yamin-hagana-neged-beitat-magal-leahor-pritsa.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          ///Kicks

          { name: 'Left Question Mark Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-be-hataya.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Question Mark Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-magal-be-hataya.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Back Round House Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-le-ahor.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Back Round House Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-magal-le-ahor.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Axe Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-patish.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Axe Kick', expertiseLevel: 'blue',  modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'yamin-beitat-patish.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Turn Back Round House Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-magal-leahor-besivuv.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Turn Back Round House Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-magal-leahor-besivuv.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Block Front Round House Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-agana-neged-magal-lefanim-ima-shok.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Block Front Round House Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-agana-neged-magal-lefanim-ima-shok.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Block  Round House Kick To Ribs', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagan-neged-beitat-magal-le-tslaot.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Block Round House Kick To Ribs', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagan-neged-beitat-magal-le-tslaot.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },


          { name: 'Left Front Kick And Round House Kick', expertiseLevel: 'orange', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-regila-u-beitat-magal-beota-regel.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Front Kick And Round House Kick', expertiseLevel: 'orange', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-regila-u-beitat-magal-beota-regel.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },


          { name: 'Left Turn Back Round Slap Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-stira-hitsonit-besivuv.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Turn Back Round Slap Kick', expertiseLevel: 'blue', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-stira-hitsonit-besivuv.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          { name: 'Left Side Knee Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-bereh-mihatsad.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Side Knee Kick', expertiseLevel: 'yellow', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-bereh-mihatsad.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },

          { name: 'Left Underhook Front Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-gziza-kidmit.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'LEFT' },
          { name: 'Right Underhook Front Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'yamin-gziza-kidmit.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'RIGHT' },
          { name: 'Left Underhook Back Kick', expertiseLevel: 'blue',  modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'smol-gziza-ahorit.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'LEFT' },
          { name: 'Right Underhook Back Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING],file: 'yamin-gziza-ahorit.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'RIGHT' },
          { name: 'Left Underhook Back And Front Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-gziza-kidmit-ve-ahorit.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'LEFT' },
          { name: 'Right Underhook Back And Front Kick', expertiseLevel: 'blue', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-gziza-kidmit-ve-ahorit.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'RIGHT' },

          { name: 'Right Regular Hill Kick To Chin', expertiseLevel: 'brown', modes: [MODES.RESPONDING], file: 'yamin-beita-regila-im-akev-le-santer.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Regular Hill Kick To Chin', expertiseLevel: 'brown', modes: [MODES.RESPONDING], file: 'smol-beita-regila-im-akev-le-santer.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          { name: 'Right Regular Hill Kick To Chin', expertiseLevel: 'orange', modes: [MODES.PERFORMING], file: 'yamin-beita-regila-im-akev-le-santer.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Regular Hill Kick To Chin', expertiseLevel: 'orange', modes: [MODES.PERFORMING], file: 'smol-beita-regila-im-akev-le-santer.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },


          { name: 'Right Regular Backward Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-regila-leahor.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Regular Backward Kick', expertiseLevel: 'yellow', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-regila-leahor.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          { name: 'Right Snooker Backward Kick', expertiseLevel: 'orange', modes: [MODES.PERFORMING], file: 'yamin-beitat-snukeret-leahor.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'GROIN', side: 'RIGHT' },
          { name: 'Left Snooker Backward Kick', expertiseLevel: 'orange', modes: [MODES.PERFORMING], file: 'smol-beitat-snukeret-leahor.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'GROIN', side: 'LEFT' },

          { name: 'Right Front Kick Left Round House Jump Kick', expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-regila-u-beitat-nagal-benitur.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Front Kick Right Round House Jump Kick', expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-regila-u-beitat-nagal-benitur.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          { name: 'Right Front Kick And Round House Kick. Same Leg', expertiseLevel: 'green',modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beita-regila-ubeitat-magal-beota-regel.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Front Kick And Round House Kick. Same Leg',expertiseLevel: 'green', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beita-regila-ubeitat-magal-beota-regel.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          { name: 'Left Defending Front Kick', expertiseLevel: 'orange', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'smol-beitat-hagana-lefanim.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'LEFT' },
          { name: 'Right Defending Front Kick', expertiseLevel: 'orange', modes:[MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-beitat-hagana-lefanim.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'FOOT', side: 'RIGHT' },


          // { name: 'Heel Kick', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Kicks', priority: 'medium', selected: true, weight: 1, targetLevel: 'SHIN', side: 'RIGHT' },

          // { name: 'Spinning Outside Slap Kick', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Kicks', priority: 'low', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          //Kinfe
          { name: 'Right Hand Knife Top Front Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-lefanim-tkifat-sakin-me-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },
          { name: 'Left Hand Knife Top Front Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-lefanim-tkifat-sakin-me-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },

          { name: 'Right Hand Knife Ribs Side Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-lefanim-tkifat-sakin-le-tslaot.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
          { name: 'Left Hand Knife Ribs Side Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-lefanim-tkifat-sakin-le-tslaot.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },

          { name: 'Right Hand Knife Stomach Side Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-lefanim-tkifat-sakin-le-beten.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },
          { name: 'Left Hand Knife Stomach Side Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-lefanim-tkifat-sakin-le-beten.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },

          { name: 'Right Hand Knife Bottom Front Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-lefanim-tkifat-sakin-me-lamata.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },
          { name: 'Left Hand Knife Bottom Front Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-lefanim-tkifat-sakin-me-lamata.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },


          { name: 'Left Hand Knife Top Back Attack', expertiseLevel: 'green', modes:[MODES.RESPONDING], file: 'smol-dkirat-gav-mi-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'BACK', side: 'LEFT' },
          { name: 'Right Hand Knife Top Back Attack', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-dkirat-gav-mi-lemamala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'BACK', side: 'RIGHT' },


          { name: 'Left Attacker Attacks From Side Upfront', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-ha-tsad-tkifat-sakin-melafanim-me-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Attacker Attacks From Side Upfront', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-ha-tsad-tkifat-sakin-melafanim-me-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          { name: 'Left Attacker  Attacks From Back Side Up ', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-ha-tsad-tkifat-sakin-meahor-me-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
          { name: 'Right Attacker  Attacks From Back Side Up ', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-ha-tsad-tkifat-sakin-meahor-me-lemala.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'RIGHT' },

          { name: 'Left Attacker Attacks From Side Infront', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-ha-tsad-tkifat-sakin-melefanim-me-kadima.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Attacker Attacks From Side Infront', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-ha-tsad-tkifat-sakin-melefanim-me-kadima.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left Attacker Attacks From Side Back', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-ha-tsad-tkifat-sakin-meahira.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Attacker Attacks From Side Back', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-ha-tsad-tkifat-sakin-meahira.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left Attacker Attacks From Side Bottom', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-ha-tsad-tkifat-sakin-melefanim-me-lemata.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Attacker Attacks From Side Bottom', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-ha-tsad-tkifat-sakin-melefanim-me-lemata.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },

          { name: 'Left Attacker Attacks From Side  Bottom Behind', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'smol-tokef-me-ha-tsad-tkifat-sakin-meahor-me-lemata.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Attacker Attacks From Side  Bottom Behind', expertiseLevel: 'green', modes: [MODES.RESPONDING], file: 'yamin-tokef-me-ha-tsad-tkifat-sakin-meahor-me-lemata.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },


          { name: 'Left Attacker Attacks From Side. Straight Attack', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'smol-tkifa-mehtsad-dkira-yashara.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Attacker Attacks From Side. Straight Attack', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'yamin-tkifa-mehtsad-dkira-yashara.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },


          { name: 'Right Hand Knife Threat To Left Neck Next to Wall', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'smol-iyum-sakin-leorek-smol-leyad-kir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
          { name: 'Left Hand Knife Threat To Right Neck Next To Wall', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'yamin-iyum-sakin-leorek-smol-leyad-kir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },

          { name: 'Left Hand Knife Threat Blade To Throat', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'smol-iyum-sakin-lahav-legurgoret-yad-kfufa-leyad-akir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },
          { name: 'Right Hand Knife Threat To Right Neck', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'yamin-iyum-sakin-lahav-legurgoret-yad-kfufa-leyad-akir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },

          { name: 'Left Defence Against Straight Attack From Side. Dead Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagan-neged-dkira-yashara-mehatsad-tsad-met.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Defence Against Straight Attack From Side. Dead Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagan-neged-dkira-yashara-mehatsad-tsad-met.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left Defence Against Straight Attack From Side. Live Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagan-neged-dkira-yashara-mehatsad-tsad-hay.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Defence Against Straight Attack From Side. Live Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagan-neged-dkira-yashara-mehatsad-tsad-hay.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },


          { name: 'Left Defence Against Oriental Knife Attack. Hands', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagana-neged-dkira-mizrahit-yad.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Defence Against Oriental Knife Attack. Hands', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagana-neged-dkira-mizrahit-yad.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },

          { name: 'Left Defence Against Straight Bottom Attack', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagan-neged-dkira-yashara-nemuha.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Defence Against Straight Bottom Attack', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagan-neged-dkira-yashara-nemuha.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },

          { name: 'Left Internal Defence Against Straight Attack From Side. Live Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagana-pnimit-neged-dkira-yashara-meatsad-tsad-hay.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Straight Attack From Side. Live Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagana-pnimit-neged-dkira-yashara-meatsad-tsad-hay.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          { name: 'Left Internal Defence Against Straight Attack From Side. Dead Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagana-pnimit-neged-dkira-yashara-meatsad-tsad-met.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right Internal Defence Against Straight Attack From Side. Dead Side', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagana-pnimit-neged-dkira-yashara-meatsad-tsad-met.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          
          //Knife Threats

          { name: 'Left Hand Knife Threat Blade To Throat.Straight Hand', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'smol-iyum-samin-hod-lagugoret-leyad-kir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },
          { name: 'Right Hand Knife Threat Blade To Right Neck.Straight Hand', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'yamin-iyum-sakin-hod-lagugoret-leyad-kir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },

           { name: 'Left Hand Knife Threat Point To Throat.Straight Hand', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'smol-iyum-sakin-lahav-legurgoret-yad-yashara-leyad-akir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },
          { name: 'Right Hand Knife Threat Point To Right Neck.Straight Hand', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'yamin-iyum-sakin-lahav-legurgoret-yad-yashara-leyad-akir.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },


          { name: 'Left Hand Knife Oriental Back Attack', expertiseLevel: 'blue', modes:[MODES.RESPONDING], file: 'smol-dkira-mizrahit-mi-ahor.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'BACK', side: 'LEFT' },
          { name: 'Right Hand Knife Oriental Back Attack', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'yamin-dkira-mizrahit-mi-ahor.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'BACK', side: 'RIGHT' },

         

          { name: 'Left Straight Bottom Attack', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'smol-dkira-yashara-nemuha.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'LEFT' },
          { name: 'Right Straight Bottom Attack', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'yamin-dkira-yashara-nemuha.wav', category: 'Knife', priority: 'high', selected: true, weight: 1, targetLevel: 'STOMACH', side: 'RIGHT' },

          // Hand-Grip
      { name: 'Left Hand Grip', expertiseLevel: 'yellow', modes:[MODES.RESPONDING], file: 'smol-tfisat-yad-mul-yad.wav', category: 'Hand-Grip', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
      { name: 'Right Hand Grip', expertiseLevel: 'yellow', modes:[MODES.RESPONDING], file: 'yamin-tfisat-yad-mul-yad.wav', category: 'Hand-Grip', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
    
          { name: 'Left Release From A Side Neck Grab And Take Down', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-shihrur-me-tfisat-tsavar-me-ha-tsad-ve-apala.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },
          { name: 'Right Release From A Side Neck Grab And Take Down', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-shihrur-me-tfisat-tsavar-me-ha-tsad-ve-apala.wav', category: 'Defence', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },

          //On the ground
            { name: 'Laying Both Hands Grip', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-tfisat-yadaim-be-shkiva.wav', category: 'Hand-Grip', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
            { name: 'Release From Choke on the ground. Straight Arms', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-hanika-beshkiva-yadaim-yasharot.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Choke on the ground. Straight Arms', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'hanika-beshkiva-yadaim yasharot.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Release From Choke on the ground. Bent Arms', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-hanika-be-shkiva-yadaim-kfufot.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Choke on the ground. Bent Arms', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'hanika-be-shkiva-yadaim-kfufot.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Tight Choke on the ground.', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'hanika-tsnuda-be-shkiva.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Release From Tight Choke on the ground.', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-hanika-tsnuda-be-shkiva.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Release From Side Choke on the ground.', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-hanika-me-hatsad-be-shkiva.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
            { name: 'Side Choke on the ground.', expertiseLevel: 'blue', modes: [MODES.RESPONDING], file: 'hanika-me-hatsad-be-shkiva.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
//Release from chokes
            { name: 'Release From Choke Next To Wall Not Tight',expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-hanika-la-kir-lo-tsmuda.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
            { name: 'Release From Tight Choke Next To Wall',expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'shihrur-me-hanika-la-kir-tsmuda-me-lefanim.wav', category: 'Choke', priority: 'medium', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },

          //Kick Defence
/*
          { name: 'Left External Defence Against Kick. Breakthrough', expertiseLevel: 'None', modes: [MODES.PERFORMING], file: 'smol-hagana-hitsonit-neged-beita-pritsa.wav', category: 'Defence', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },
          { name: 'Right External Defence Against Kick. Breakthrough', expertiseLevel: 'None', modes: [MODES.PERFORMING], file: 'yamin-hagana-hitsonit-neged-beita-pritsa.wav', category: 'Defence', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
*/
     //Knee-Defence
          { name: 'Left Defend Against Left Round Knee', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'smol-hagana-neged-beitat-bereh-mi-ha-tsad.wav', category: 'Knee-Protection', priority: 'high', selected: true, weight: 1, targetLevel: 'BACK', side: 'LEFT' },
          { name: 'Right Protect Against Left Round Knee', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'yamin-hagana-neged-beitat-bereh-mi-ha-tsad.wav', category: 'Knee-Protection', priority: 'high', selected: true, weight: 1, targetLevel: 'BACK', side: 'RIGHT' },
      // Knees
      // { name: 'Vertical Knee Strike', expertiseLevel: 'None', file: 'vertical_knee_strike.wav', category: 'Knees', priority: 'medium', selected: true, weight: 1, targetLevel: 'GROIN', side: 'RIGHT' },

      // // Defenses/Grabs
      // { name: 'Defense Against Front Choke', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
      // { name: 'Defense Against Side Headlock', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'HEAD', side: 'LEFT' },
      // { name: 'Defense Against Bear Hug', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
      // { name: 'Escape From Mount', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'LEFT' },

      // // Weapons
      // { name: 'Defense Against Knife Stab', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Weapons', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' },
          // { name: 'Defense Against Gun Front', expertiseLevel: 'None', file: 'smol-beitat-magal-gvoa.wav', category: 'Weapons', priority: 'high', selected: true, weight: 1, targetLevel: 'CHEST', side: 'RIGHT' }
          { name: 'Fall Prevention Grab Calves In Front To Take Down', expertiseLevel: 'blue', modes: [MODES.PERFORMING], file: 'mniat-nefila-ne-havikat-shokaim-melefanim-le-apala.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'HIP', side: 'RIGHT' },
          { name: 'Grab Calves In Front To Take Down', expertiseLevel: 'blue', modes: [MODES.RESPONDING ],file: 'havikat-shokaim-me-lefanim-le-apala.wav', category: 'Take Down', priority: 'high', selected: true, weight: 1, targetLevel: 'HIP', side: 'RIGHT' },
//Release from Grab
     
      { name: 'Left Arm around the neck from behind – a hold on the nape; the defender is bent forward.', expertiseLevel: 'brown',modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'smol-havikat-tsavar-meahor-batiah-al-haoref-magen-kafuf-lefanim.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'LEFT' },
       { name: 'Right Arm around the neck from behind – a hold on the nape; the defender is bent forward.',expertiseLevel: 'brown', modes: [MODES.PERFORMING, MODES.RESPONDING], file: 'yamin-havikat-tsavar-meahor-batiah-al-haoref-magen-kafuf-lefanim.wav', category: 'Defenses/Grabs', priority: 'high', selected: true, weight: 1, targetLevel: 'NECK', side: 'RIGHT' },
         
         
         //Grabs
          { name: 'Grab Calves In Front To Take Down', modes: [MODES.RESPONDING ],expertiseLevel: 'blue', file: 'havikat-shokaim-me-lefanim-le-apala.wav', category: 'Take Down', priority: 'high', selected: true, weight: 1, targetLevel: 'HIP', side: 'RIGHT' },
    ]
  }

  getTechniques(): Technique[] {
    return [...this.techniques]
  }

  getTechniquesByCategory(category: TechniqueCategory): Technique[] {
    return this.techniques.filter(t => t.category === category)
  }

  updateTechniquePriority(name: string, priority: PriorityLevel): void {
    const technique = this.techniques.find(t => t.name === name)
    if (technique) {
      technique.priority = priority
    }
  }

  updateTechniqueSelection(name: string, selected: boolean): void {
    const technique = this.techniques.find(t => t.name === name)
    if (technique) {
      technique.selected = selected
    }
  }

  selectAllTechniques(): void {
    this.techniques.forEach(t => t.selected = true)
  }

  deselectAllTechniques(): void {
    this.techniques.forEach(t => t.selected = false)
  }

  getSelectedTechniques(): Technique[] {
    return this.techniques.filter(t => t.selected)
  }

  isReady(): boolean {
    return this.isInitialized
  }
}
