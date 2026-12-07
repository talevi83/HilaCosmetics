import { FinderAnswers, FinderOption, FinderRecommendation } from '../types';
import { TREATMENTS } from './treatments';

export const FINDER_STEPS: {
  key: keyof FinderAnswers;
  stepNumber: number;
  title: string;
  subtitle: string;
  options: FinderOption[];
}[] = [
  {
    key: 'concern',
    stepNumber: 1,
    title: 'מהו הדגש העיקרי שמעסיק את העור שלך כרגע?',
    subtitle: 'בחרי את האפשרות הקרובה ביותר למטרה שלך היום',
    options: [
      {
        id: 'acne',
        label: 'אקנה פעיל ופצעונים',
        description: 'התפרצויות, דלקתיות, אדמומיות או שומניות מוגברת',
      },
      {
        id: 'scars',
        label: 'צלקות פוסט-אקנה וטקסטורה',
        description: 'שקעים, כתמי עבר או מרקם עור לא חלק',
      },
      {
        id: 'pores',
        label: 'נקבוביות סתומות ושחורים',
        description: 'גודש, קומדונים, מיליומים או צורך בניקוי יסודי',
      },
      {
        id: 'antiaging',
        label: 'אנטי-אייג׳ינג, מיצוק וזוהר',
        description: 'עור עייף, חוסר לחות, קמטוטים או רצון בחידוש',
      },
    ],
  },
  {
    key: 'sensitivity',
    stepNumber: 2,
    title: 'איך היית מגדירה את רמת הרגישות של העור שלך?',
    subtitle: 'נתאים את עוצמת הפרוטוקול והחומרים הפעילים במדויק',
    options: [
      {
        id: 'sensitive',
        label: 'רגיש / נוטה לאדמומיות ויובש',
        description: 'מגיב מהר לשינויים או לתכשירים חדשים',
      },
      {
        id: 'balanced',
        label: 'מאוזן עד מעורב',
        description: 'רגישות מתונה באזור ה-T או בלחיים',
      },
      {
        id: 'resilient',
        label: 'עמיד / שומני יחסית',
        description: 'לרוב מקבל היטב חומרים פעילים וניקוי עמוק',
      },
    ],
  },
  {
    key: 'experience',
    stepNumber: 3,
    title: 'האם כבר עברת טיפולים קוסמטיים או השתמשת בתכשירים פעילים?',
    subtitle: 'כדי שנדע האם להתחיל באבחון ושיקום בסיסי או ישר בפרוטוקול ממוקד',
    options: [
      {
        id: 'first-time',
        label: 'זו הפעם הראשונה שלי / רוצה אבחון מסודר',
        description: 'חשוב לי להבין את מצב העור ולבנות בסיס נכון',
      },
      {
        id: 'occasional',
        label: 'עברתי טיפולים בעבר לסירוגין',
        description: 'מחפש/ת תהליך מדויק יותר עם תוצאות יציבות',
      },
      {
        id: 'experienced',
        label: 'כבר משתמש/ת בחומרים פעילים ומחפש/ת שלב מתקדם',
        description: 'רוצה להעמיק תוצאות ולשפר מרקם בצורה ממוקדת',
      },
    ],
  },
];

const OPTION_LABELS: Record<string, string> = {
  acne: 'אקנה פעיל ופצעונים',
  scars: 'צלקות פוסט-אקנה וטקסטורה',
  pores: 'נקבוביות סתומות ושחורים',
  antiaging: 'אנטי-אייג׳ינג, מיצוק וזוהר',
  sensitive: 'עור רגיש / נוטה לאדמומיות',
  balanced: 'עור מאוזן עד מעורב',
  resilient: 'עור עמיד / שומני יחסית',
  'first-time': 'פעם ראשונה / צורך באבחון מסודר',
  occasional: 'ניסיון קודם לסירוגין',
  experienced: 'שימוש פעיל קיים / חיפוש אחר פרוטוקול מתקדם',
};

export function getTreatmentRecommendation(answers: FinderAnswers): FinderRecommendation {
  let treatmentId = 'skin-diagnosis-homecare';
  let reason =
    'כיוון שזו נקודת הפתיחה הנכונה ביותר לעור רגיש או בפעם הראשונה, אבחון עור מקצועי יאפשר לדייק עבורך טיפול ושגרת BIOFOR בטוחה.';

  if (answers.concern === 'acne') {
    if (answers.experience === 'first-time' && answers.sensitivity === 'sensitive') {
      treatmentId = 'skin-diagnosis-homecare';
      reason =
        'לעור רגיש עם התפרצויות בפעם הראשונה מומלץ להתחיל באבחון עור מדויק והרגעת מחסום העור לצד טיפול מותאם.';
    } else {
      treatmentId = 'active-acne';
      reason =
        'טיפול אקנה פעיל מנטרל דלקתיות, מנקז גודש ומאזן את הפרשת הסבום כבר מהמפגש הראשון, בשילוב התאמת שגרה לבית.';
    }
  } else if (answers.concern === 'scars') {
    if (answers.experience === 'first-time') {
      treatmentId = 'skin-diagnosis-homecare';
      reason =
        'לפני סדרת שיקום צלקות, הילה בודקת שמוקדים פעילים רגועים ושהעור מוכן למיקרונידלינג מבוקר להחלקת הטקסטורה.';
    } else {
      treatmentId = 'post-acne-microneedling';
      reason =
        'מיקרונידלינג ושיקום צלקות מעודדים ייצור קולגן חדש לטשטוש סימנים והחלקת מרקם העור בצורה מבוקרת.';
    }
  } else if (answers.concern === 'pores') {
    treatmentId = 'deep-cleansing';
    reason =
      'טיפול פנים ניקוי עמוק יפתח וישחרר נקבוביות גדושות ושחורים בעדינות וביסודיות, וישאיר את העור נקי, נושם וזוהר.';
  } else if (answers.concern === 'antiaging') {
    treatmentId = 'mesotherapy-anti-aging';
    reason =
      'טיפול מזותרפיה ואנטי-אייג׳ינג מחדיר רכיבים פעילים לעומק העור לשיפור הגמישות, המיצוק והלחות ללא זמן החלמה ממושך.';
  }

  const treatment = TREATMENTS.find((item) => item.id === treatmentId) ?? TREATMENTS[0];

  const concernText = OPTION_LABELS[answers.concern] ?? answers.concern;
  const sensitivityText = OPTION_LABELS[answers.sensitivity] ?? answers.sensitivity;
  const experienceText = OPTION_LABELS[answers.experience] ?? answers.experience;

  const whatsappMessage = `היי הילה, מילאתי את שאלון ההתאמה באתר והמלצת המערכת היא "${treatment.title}".\nהפרטים שלי:\n• מטרה עיקרית: ${concernText}\n• רגישות העור: ${sensitivityText}\n• ניסיון קודם: ${experienceText}\nאשמח להתייעץ ולתאם תור בקליניקה ברמת גן.`;

  return {
    treatment,
    reason,
    whatsappMessage,
  };
}
