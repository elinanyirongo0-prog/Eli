import { Lesson } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'l1',
    title: 'Introduction to Microsoft Word',
    category: 'Microsoft Word',
    icon: 'FileText',
    level: 'Basic',
    takeaways: [
      'Word is used for document creation like letters and resumes.',
      'The Ribbon is the main menu for all tools.',
      'Basic shortcuts like Ctrl+S (Save) and Ctrl+C (Copy) are essential.',
      'Templates can save time by providing pre-designed layouts.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/word-for-windows-training-7bcd85e6-2c30-4542-8447-6488ff06a2a8',
    furtherReadingLinks: [
      { title: 'GCFGlobal: Word Basics', url: 'https://edu.gcfglobal.org/en/word/' },
      { title: 'Microsoft: Create a document', url: 'https://support.microsoft.com/en-us/office/create-a-document-in-word-1746069f-7d79-4915-8b42-44005799798e' }
    ],
    assignments: [
      { id: 'a1-1', question: 'What is the primary use of Microsoft Word?', type: 'multiple-choice', options: ['Data analysis', 'Document creation', 'Email management', 'Photo editing'], correctAnswer: 'Document creation', dueDate: '2026-03-07' },
      { id: 'a1-2', question: 'Describe one benefit of using a template in Word.', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Microsoft Word Basics
Microsoft Word is a powerful word processing program that allows you to create professional documents such as letters, reports, and resumes. It is part of the Microsoft Office suite.

![Microsoft Word Interface](https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80)

## The Ribbon Interface
The **Ribbon** is the main menu at the top of the screen. It is organized into **Tabs** (like Home, Insert, Layout), which contain **Groups** of related commands.

- **Home Tab**: Contains the most frequently used commands like font formatting and paragraph alignment.
- **Insert Tab**: Used to add elements like tables, pictures, and page numbers.
- **Layout Tab**: Controls page orientation, margins, and columns.

## Formatting Your Document
Formatting allows you to change the appearance of your text to make it more readable and professional.
- **Font Style**: Choose from different typefaces like Arial or Times New Roman.
- **Font Size**: Make text larger for headings or smaller for fine print.
- **Alignment**: Align text to the left, center, right, or justify it.

## Using Templates
Templates are pre-designed document layouts that save you time. Instead of starting from scratch, you can choose a template for a resume, flyer, or newsletter and simply fill in your information.

![Templates Example](https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80)

## Common Shortcuts
Mastering these shortcuts will significantly speed up your work:
- **Ctrl + S**: Save your progress frequently!
- **Ctrl + C**: Copy selected text.
- **Ctrl + V**: Paste copied text.
- **Ctrl + Z**: Undo your last action (the most useful tool!).
    `
  },
  {
    id: 'l1-int',
    title: 'Advanced Formatting in Word',
    category: 'Microsoft Word',
    icon: 'FileText',
    level: 'Intermediate',
    takeaways: [
      'Styles help maintain consistency and build Tables of Contents.',
      'Section breaks allow for different formatting in one document.',
      'SmartArt is great for creating professional diagrams.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/format-a-document-in-word-0306132a-7965-442c-982c-352f20847000',
    furtherReadingLinks: [
      { title: 'Microsoft: Using Styles', url: 'https://support.microsoft.com/en-us/office/customize-or-create-new-styles-d38d6e47-f308-4e51-9c17-f20448a5960d' },
      { title: 'GCFGlobal: Formatting Text', url: 'https://edu.gcfglobal.org/en/word/formatting-text/1/' }
    ],
    assignments: [
      { id: 'a1-int-1', question: 'Which feature is used to automatically generate a Table of Contents?', type: 'multiple-choice', options: ['Page Breaks', 'Styles', 'SmartArt', 'Themes'], correctAnswer: 'Styles', dueDate: '2026-03-07' },
      { id: 'a1-int-2', question: 'What is the difference between a Page Break and a Section Break?', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Intermediate Word Techniques
Take your document creation to the next level with advanced formatting and structural tools.

![Advanced Formatting](https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80)

## Styles and Themes
**Styles** are a collection of formatting instructions. Using styles like *Heading 1* and *Heading 2* is crucial for:
1. **Consistency**: Ensuring all headings look the same.
2. **Table of Contents**: Word uses headings to automatically generate a clickable Table of Contents.
3. **Navigation**: Use the Navigation Pane to jump between sections easily.

## Sections and Breaks
Understanding the difference between breaks is essential for complex documents:
- **Page Breaks**: Ends the current page and moves to the next.
- **Section Breaks**: Allows you to have different formatting in different parts of the document. For example, you can have one page in *Portrait* orientation and the next in *Landscape* within the same file.

## Tables and Graphics
- **Insert Table**: Organize data into rows and columns. You can format tables with colors and borders.
- **SmartArt**: Create professional diagrams, flowcharts, and organizational charts without needing a graphic designer.

![SmartArt Example](https://images.unsplash.com/photo-1551288049-bbbda546697a?auto=format&fit=crop&w=800&q=80)
    `
  },
  {
    id: 'l1-adv',
    title: 'Word Mastery: Mail Merge & Macros',
    category: 'Microsoft Word',
    icon: 'FileText',
    level: 'Advanced',
    takeaways: [
      'Mail Merge automates mass document creation like labels or letters.',
      'Macros record repetitive tasks to save time.',
      'Review tools like Track Changes are vital for collaboration.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/mail-merge-using-an-excel-spreadsheet-858c7d7f-5cc0-4ba1-9a7b-0a948f9d94c3',
    furtherReadingLinks: [
      { title: 'Microsoft: Create a Macro', url: 'https://support.microsoft.com/en-us/office/create-or-run-a-macro-c6b99036-905c-49a6-818a-dfb98b7c3c9c' },
      { title: 'GCFGlobal: Mail Merge', url: 'https://edu.gcfglobal.org/en/word/mail-merge/1/' }
    ],
    assignments: [
      { id: 'a1-adv-1', question: 'What is a Macro in Microsoft Word?', type: 'text', dueDate: '2026-03-07' },
      { id: 'a1-adv-2', question: 'Which tool is best for collaborating on a document with others?', type: 'multiple-choice', options: ['Mail Merge', 'Track Changes', 'Macros', 'Page Layout'], correctAnswer: 'Track Changes', dueDate: '2026-03-07' }
    ],
    content: `
# Advanced Microsoft Word Mastery
Master the automation and collaboration tools that turn Word into a professional workstation.

![Automation and Collaboration](https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80)

## Mail Merge
**Mail Merge** allows you to create hundreds of personalized documents (like letters, envelopes, or labels) from a single data source, such as an Excel spreadsheet or Outlook contact list.
- **Step 1**: Select your document type.
- **Step 2**: Connect to your data source.
- **Step 3**: Insert "Merge Fields" (e.g., <<First_Name>>).
- **Step 4**: Finish and Merge!

## Automation with Macros
A **Macro** is a series of commands and instructions that you group together as a single command to accomplish a task automatically.
- **Recording**: You can "record" your mouse clicks and keystrokes.
- **Running**: Assign the macro to a button or keyboard shortcut to repeat the task instantly.

## Collaboration and Review
Word is built for teamwork. Use these tools to work with others:
- **Track Changes**: Every edit made to the document is highlighted, allowing the owner to *Accept* or *Reject* changes.
- **Comments**: Leave notes in the margin to discuss specific parts of the text.
- **Protect Document**: Restrict editing to only certain parts of the document or require a password.

![Reviewing Documents](https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80)
    `
  },
  {
    id: 'l2',
    title: 'Excel Formulas & Functions',
    category: 'Microsoft Excel',
    icon: 'Table',
    level: 'Basic',
    takeaways: [
      'Cells are the building blocks of Excel.',
      'Formulas always start with an equals sign (=).',
      'SUM, AVERAGE, and IF are the most common basic functions.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/excel-for-windows-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb',
    furtherReadingLinks: [
      { title: 'GCFGlobal: Excel Formulas', url: 'https://edu.gcfglobal.org/en/excel2016/creating-more-complex-formulas/1/' },
      { title: 'Microsoft: Basic Excel Formulas', url: 'https://support.microsoft.com/en-us/office/basic-excel-formulas-and-functions-0035541e-3554-463d-8e7e-35541e35541e' }
    ],
    assignments: [
      { id: 'a2-1', question: 'What symbol must every formula in Excel start with?', type: 'multiple-choice', options: ['+', '-', '=', '*'], correctAnswer: '=', dueDate: '2026-03-07' },
      { id: 'a2-2', question: 'Write a formula to add the values in cells A1 to A5.', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Microsoft Excel Essentials
Excel is a spreadsheet program used for data analysis, calculations, and visualization.

## Basic Concepts
- **Cell**: The intersection of a row and a column.
- **Workbook**: An Excel file containing one or more worksheets.
- **Formula Bar**: Where you enter or edit data and formulas.

## Essential Formulas
Excel formulas always start with an equals sign (=). Here are the most important ones to know:

- **SUM**: Used to add up a range of numbers. It is much faster than adding cells individually (e.g., =A1+A2+A3...).
  - *Example*: \`=SUM(A1:A10)\` adds all values from cell A1 through A10.
- **AVERAGE**: Calculates the arithmetic mean of a group of numbers by adding them and dividing by the count.
  - *Example*: \`=AVERAGE(B1:B5)\` finds the average of the values in cells B1 to B5.
- **MAX**: Finds the largest value in a set of data.
  - *Example*: \`=MAX(C1:C20)\` returns the highest number in that range.
- **IF**: One of the most powerful functions in Excel. It performs a logical test and returns one value if the result is TRUE, and another if it is FALSE.
  - *Example*: \`=IF(D1>50, "Pass", "Fail")\` checks if D1 is greater than 50; if so, it displays "Pass", otherwise "Fail".
    `
  },
  {
    id: 'l2-int',
    title: 'Excel Charts and Graphs',
    category: 'Microsoft Excel',
    icon: 'BarChart',
    level: 'Intermediate',
    takeaways: [
      'Charts help visualize trends and patterns in data.',
      'Bar charts are good for comparisons; Line charts are good for trends over time.',
      'Pie charts show parts of a whole.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2',
    assignments: [
      { id: 'a2-int-1', question: 'Which chart type is best for showing trends over time?', type: 'multiple-choice', options: ['Pie Chart', 'Bar Chart', 'Line Chart', 'Scatter Plot'], correctAnswer: 'Line Chart', dueDate: '2026-03-07' },
      { id: 'a2-int-2', question: 'When would you use a Pie Chart instead of a Bar Chart?', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Excel Data Visualization
Charts and graphs turn raw data into visual stories.

## Common Chart Types
- **Bar/Column Charts**: Best for comparing different categories.
- **Line Charts**: Ideal for showing trends over time (e.g., sales over a year).
- **Pie Charts**: Used to show proportions of a whole.

## Creating a Chart
1. Select your data range.
2. Go to the **Insert** tab.
3. Choose the desired chart type.
4. Use **Chart Design** to customize colors and styles.
`
  },
  {
    id: 'l2-adv',
    title: 'Data Analysis with Excel',
    category: 'Microsoft Excel',
    icon: 'Table',
    level: 'Advanced',
    takeaways: [
      'Pivot Tables summarize huge datasets in seconds.',
      'VLOOKUP and XLOOKUP are essential for merging data from different tables.',
      'Conditional Formatting highlights important data automatically.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-b708-40a5-a088-729738734607',
    assignments: [
      { id: 'a2-adv-1', question: 'What is the primary purpose of a PivotTable?', type: 'text', dueDate: '2026-03-07' },
      { id: 'a2-adv-2', question: 'Which function is the modern replacement for VLOOKUP?', type: 'multiple-choice', options: ['HLOOKUP', 'INDEX/MATCH', 'XLOOKUP', 'SEARCH'], correctAnswer: 'XLOOKUP', dueDate: '2026-03-07' }
    ],
    content: `
# Advanced Excel Analysis
Master the tools used by professionals for deep data insights.

## Pivot Tables
- **Pivot Tables**: Summarize large amounts of data quickly without formulas.
- **Slicers**: Add interactive filters to your Pivot Tables.

## Lookup Functions
- **VLOOKUP**: Find data in a large table by searching for a value in the first column.
- **XLOOKUP**: The modern, more flexible replacement for VLOOKUP.

## Data Visualization
- **Charts**: Create Bar, Line, and Pie charts to represent data visually.
- **Conditional Formatting**: Automatically change cell colors based on their values.
    `
  },
  {
    id: 'l3',
    title: 'Creating Impactful PowerPoints',
    category: 'Microsoft PowerPoint',
    icon: 'Presentation',
    level: 'Basic',
    takeaways: [
      'Keep slides simple and use high-contrast colors.',
      'Transitions move between slides; Animations move objects on a slide.',
      'Use F5 to quickly start your presentation.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/powerpoint-for-windows-training-40e8c930-cb0b-40d8-82c4-bd53d3398787',
    assignments: [
      { id: 'a3-1', question: 'What is the shortcut key to start a PowerPoint presentation from the beginning?', type: 'multiple-choice', options: ['F1', 'F5', 'F11', 'Ctrl+P'], correctAnswer: 'F5', dueDate: '2026-03-07' },
      { id: 'a3-2', question: 'Name two design principles for a good PowerPoint slide.', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# PowerPoint Presentation Skills
PowerPoint is used to create visual presentations for meetings, classes, and more.

## Design Principles
- **Keep it Simple**: Don't overload slides with text.
- **High Contrast**: Use dark text on light backgrounds or vice versa.
- **Visuals**: Use high-quality images and charts.

## Presentation Tips
- Use **Transitions** between slides.
- Use **Animations** for bullet points.
- Press **F5** to start the slideshow from the beginning.
    `
  },
  {
    id: 'l3-int',
    title: 'Animations and Transitions',
    category: 'Microsoft PowerPoint',
    icon: 'Zap',
    level: 'Intermediate',
    takeaways: [
      'Transitions are effects between slides.',
      'Animations are effects on individual slide objects.',
      'Overusing effects can distract the audience.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/add-transitions-between-slides-3fde3072-3168-466c-ad89-544dd08057a3',
    assignments: [
      { id: 'a3-int-1', question: 'What is the difference between a Transition and an Animation?', type: 'text', dueDate: '2026-03-07' },
      { id: 'a3-int-2', question: 'Which tab do you use to add effects to a single bullet point?', type: 'multiple-choice', options: ['Design', 'Transitions', 'Animations', 'Insert'], correctAnswer: 'Animations', dueDate: '2026-03-07' }
    ],
    content: `
# PowerPoint Motion Effects
Bring your slides to life with transitions and animations.

## Transitions
Transitions occur when you move from one slide to the next. They help set the pace of the presentation.
- **Fade**: A subtle, professional choice.
- **Push**: Good for showing a sequence.
- **Morph**: A powerful tool for smooth object movement between slides.

## Animations
Animations are applied to text, images, or shapes on a single slide.
- **Entrance**: How an object appears.
- **Emphasis**: Drawing attention to an object already on the slide.
- **Exit**: How an object leaves the slide.
`
  },
  {
    id: 'l3-adv',
    title: 'Mastering Slide Masters',
    category: 'Microsoft PowerPoint',
    icon: 'Presentation',
    level: 'Advanced',
    takeaways: [
      'Slide Masters control the look of every slide in your presentation.',
      'Multimedia like video and audio can make presentations more engaging.',
      'Hyperlinks and Action Buttons add interactivity.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/what-is-a-slide-master-b9abb2a0-7aef-4257-a14e-432d8ef27a14',
    assignments: [
      { id: 'a3-adv-1', question: 'What is a Slide Master?', type: 'text', dueDate: '2026-03-07' },
      { id: 'a3-adv-2', question: 'How can you add a video to a PowerPoint slide?', type: 'multiple-choice', options: ['Insert > Video', 'Design > Video', 'Home > Video', 'Transitions > Video'], correctAnswer: 'Insert > Video', dueDate: '2026-03-07' }
    ],
    content: `
# Professional PowerPoint Design
Learn how to create consistent, high-end presentations efficiently.

## Slide Masters
- **Slide Master**: The top slide in a hierarchy that stores information about the theme and layouts.
- **Layouts**: Create custom placeholders for text, images, and videos.

## Multimedia Integration
- **Video**: Embed YouTube or local videos directly into slides.
- **Audio**: Add background music or narration to your presentation.

## Interactive Elements
- **Hyperlinks**: Link to websites or other slides.
- **Action Buttons**: Create buttons that perform specific tasks when clicked.
    `
  },
  {
    id: 'l4',
    title: 'Desktop Publishing with Publisher',
    category: 'Microsoft Publisher',
    icon: 'Layout',
    level: 'Basic',
    takeaways: [
      'Publisher focuses on page layout rather than long text.',
      'Text boxes are the primary way to add and move text.',
      'Guides and Master Pages help maintain a professional, consistent design.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/publisher',
    assignments: [
      { id: 'a4-1', question: 'What is the primary focus of Microsoft Publisher?', type: 'multiple-choice', options: ['Spreadsheets', 'Page layout and design', 'Database management', 'Email'], correctAnswer: 'Page layout and design', dueDate: '2026-03-07' },
      { id: 'a4-2', question: 'Why are text boxes important in Publisher?', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Microsoft Publisher Basics
Publisher is a desktop publishing application that differs from Word in that the focus is placed on page layout and design rather than text composition and proofing.

## Common Uses
- **Brochures** and Newsletters
- **Business Cards** and Greeting Cards
- **Posters** and Flyers

## Key Concepts
- **Text Boxes**: All text in Publisher is contained within boxes that can be moved and resized.
- **Master Pages**: Used to create a consistent look across multiple pages.
- **Guides**: Non-printing lines that help you align objects.
    `
  },
  {
    id: 'l5',
    title: 'Understanding Windows OS',
    category: 'Windows OS',
    icon: 'Monitor',
    level: 'Basic',
    takeaways: [
      'The Desktop and Taskbar are your primary workspace.',
      'File Explorer is used to manage all your documents and folders.',
      'File extensions (.docx, .exe) tell Windows how to open a file.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/windows',
    assignments: [
      { id: 'a5-1', question: 'What is the bar at the bottom of the Windows screen called?', type: 'multiple-choice', options: ['Title bar', 'Menu bar', 'Taskbar', 'Status bar'], correctAnswer: 'Taskbar', dueDate: '2026-03-07' },
      { id: 'a5-2', question: 'What is the purpose of a file extension?', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Windows Operating System
Windows is a graphical operating system developed by Microsoft. It allows you to manage files, run software, and connect to the internet.

## Core Components
- **Desktop**: The main workspace on your screen.
- **Taskbar**: The bar at the bottom containing the Start button and open apps.
- **File Explorer**: The tool used to browse files and folders.
- **Control Panel / Settings**: Where you change system configurations.

## File Management
- **Folders**: Used to organize files.
- **Extensions**: Files have suffixes like .docx, .xlsx, or .exe that tell the OS what kind of file it is.
    `
  },
  {
    id: 'l5-int',
    title: 'System Maintenance & Security',
    category: 'Windows OS',
    icon: 'Monitor',
    level: 'Intermediate',
    takeaways: [
      'Disk Cleanup and Task Manager help keep your PC fast.',
      'Windows Update is critical for staying safe from hackers.',
      'Always back up your files to OneDrive or an external drive.'
    ],
    furtherReading: 'https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a059f-1199-45c9-b00d-403570707c13',
    assignments: [
      { id: 'a5-int-1', question: 'Which tool is used to force-close an unresponsive application?', type: 'multiple-choice', options: ['Disk Cleanup', 'File Explorer', 'Task Manager', 'Control Panel'], correctAnswer: 'Task Manager', dueDate: '2026-03-07' },
      { id: 'a5-int-2', question: 'Why is it important to run Windows Update regularly?', type: 'text', dueDate: '2026-03-07' }
    ],
    content: `
# Windows Intermediate Skills
Keep your computer running smoothly and securely.

## System Maintenance
- **Disk Cleanup**: Remove temporary files to free up space.
- **Task Manager**: Monitor system performance and force-close unresponsive apps (Ctrl + Shift + Esc).
- **Windows Update**: Keep your system patched with the latest security fixes.

## Security Basics
- **Windows Defender**: The built-in antivirus and firewall.
- **User Accounts**: Create separate accounts for different users to protect privacy.
- **Backups**: Use OneDrive or external drives to protect your important files.
    `
  },
  {
    id: 'l-hw-adv',
    title: 'Advanced Computer Architecture',
    category: 'Hardware',
    icon: 'Monitor',
    level: 'Advanced',
    takeaways: [
      'CPU architecture determines how instructions are executed.',
      'Cache memory levels (L1, L2, L3) significantly impact performance.',
      'Bus width and speed define data transfer rates between components.'
    ],
    furtherReading: 'https://en.wikipedia.org/wiki/Computer_architecture',
    assignments: [
      { id: 'a-hw-adv-1', question: 'Explain the role of the Control Unit in a CPU.', type: 'text', dueDate: '2026-04-01' }
    ],
    content: `
# Advanced Computer Architecture
Understanding how a computer works at a low level is crucial for advanced ICT studies.

## The CPU Pipeline
Modern CPUs use pipelining to execute multiple instructions simultaneously. This is like an assembly line where different stages of an instruction are handled at once.

## Memory Hierarchy
Data moves from slow storage (HDD/SSD) to faster RAM, and finally to the ultra-fast Cache memory inside the CPU.
    `
  },
  {
    id: 'l-net-adv',
    title: 'Network Security & Firewalls',
    category: 'Networking',
    icon: 'Zap',
    level: 'Advanced',
    takeaways: [
      'Firewalls act as a barrier between trusted and untrusted networks.',
      'Encryption (SSL/TLS) protects data during transmission.',
      'VPNs create secure tunnels over public networks.'
    ],
    furtherReading: 'https://en.wikipedia.org/wiki/Network_security',
    assignments: [
      { id: 'a-net-adv-1', question: 'What is the difference between a stateful and stateless firewall?', type: 'text', dueDate: '2026-04-01' }
    ],
    content: `
# Network Security
Protecting data as it travels across networks is a top priority for ICT professionals.

## Firewalls
A firewall monitors incoming and outgoing network traffic and decides whether to allow or block specific traffic based on a defined set of security rules.

## Encryption
Encryption transforms readable data into an unreadable format using a key. Only someone with the correct key can decrypt and read the data.
    `
  }
];
