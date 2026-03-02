import { Question } from './types';

export const ICT_QUESTIONS: Question[] = [
  {
    id: '1',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is known as the "brain" of the computer?',
    options: ['RAM', 'Hard Drive', 'CPU', 'GPU'],
    correctAnswer: 'CPU',
    explanation: 'The Central Processing Unit (CPU) performs most of the processing inside the computer.',
    difficulty: 'Basic'
  },
  {
    id: '2',
    type: 'one-word',
    category: 'Networking',
    question: 'What does the "W" stand for in "WWW"?',
    correctAnswer: 'World',
    explanation: 'WWW stands for World Wide Web.',
    difficulty: 'Basic'
  },
  {
    id: '3',
    type: 'multiple-choice',
    category: 'Software',
    question: 'Which of the following is an example of an Operating System?',
    options: ['Microsoft Word', 'Google Chrome', 'Linux', 'Adobe Photoshop'],
    correctAnswer: 'Linux',
    explanation: 'Linux is an open-source operating system. The others are application software.',
    difficulty: 'Basic'
  },
  {
    id: '4',
    type: 'one-word',
    category: 'Hardware',
    question: 'What is the primary volatile memory in a computer called? (3 letters)',
    correctAnswer: 'RAM',
    explanation: 'Random Access Memory (RAM) is the main volatile memory used for temporary data storage.',
    difficulty: 'Basic'
  },
  {
    id: '5',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What does HTTP stand for?',
    options: [
      'HyperText Transfer Protocol',
      'HyperText Transmission Process',
      'High Transfer Text Protocol',
      'Hyperlink Text Transfer Protocol'
    ],
    correctAnswer: 'HyperText Transfer Protocol',
    explanation: 'HTTP is the foundation of data communication for the World Wide Web.',
    difficulty: 'Basic'
  },
  {
    id: '6',
    type: 'one-word',
    category: 'Networking',
    question: 'What is the unique address assigned to every device on a network called? (2 letters)',
    correctAnswer: 'IP',
    explanation: 'An IP (Internet Protocol) address is a numerical label assigned to each device connected to a computer network.'
  },
  {
    id: '7',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'Which language is primarily used for styling web pages?',
    options: ['HTML', 'Python', 'CSS', 'SQL'],
    correctAnswer: 'CSS',
    explanation: 'Cascading Style Sheets (CSS) is used to describe the presentation of a document written in HTML.'
  },
  {
    id: '8',
    type: 'one-word',
    category: 'General',
    question: 'How many bits are in a single byte?',
    correctAnswer: '8',
    explanation: 'A byte consists of 8 bits.'
  },
  {
    id: '9',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'Which device is used to connect multiple networks together?',
    options: ['Switch', 'Router', 'Hub', 'Modem'],
    correctAnswer: 'Router',
    explanation: 'A router is a networking device that forwards data packets between computer networks.',
    difficulty: 'Intermediate'
  },
  {
    id: '10',
    type: 'one-word',
    category: 'Software',
    question: 'What is the term for software that is free to use but has a proprietary license?',
    correctAnswer: 'Freeware',
    explanation: 'Freeware is software that is available for use at no monetary cost, but usually with one or more restricted usage rights.',
    difficulty: 'Basic'
  },
  {
    id: '11',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'Which protocol is used for sending emails?',
    options: ['HTTP', 'FTP', 'SMTP', 'SNMP'],
    correctAnswer: 'SMTP',
    explanation: 'Simple Mail Transfer Protocol (SMTP) is used for sending and relaying outgoing emails.',
    difficulty: 'Intermediate'
  },
  {
    id: '12',
    type: 'one-word',
    category: 'Hardware',
    question: 'What type of storage is a USB flash drive? (Primary, Secondary, or Tertiary)',
    correctAnswer: 'Secondary',
    explanation: 'USB flash drives are a form of secondary storage, used for long-term data retention.'
  },
  {
    id: '13',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What does SQL stand for?',
    options: [
      'Structured Query Language',
      'Simple Query Language',
      'System Query Logic',
      'Standard Query List'
    ],
    correctAnswer: 'Structured Query Language',
    explanation: 'SQL is the standard language for dealing with relational databases.',
    difficulty: 'Intermediate'
  },
  {
    id: '14',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'Which shortcut key is used to center align text in Microsoft Word?',
    options: ['Ctrl + C', 'Ctrl + E', 'Ctrl + L', 'Ctrl + R'],
    correctAnswer: 'Ctrl + E',
    explanation: 'Ctrl + E is the shortcut for center alignment. Ctrl + L is for left and Ctrl + R is for right.',
    difficulty: 'Basic'
  },
  {
    id: '15',
    type: 'one-word',
    category: 'Microsoft Excel',
    question: 'What symbol must every formula in Excel start with?',
    correctAnswer: '=',
    explanation: 'All Excel formulas must begin with an equals sign (=).',
    difficulty: 'Basic'
  },
  {
    id: '16',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'Which view in PowerPoint allows you to see all slides as thumbnails on one screen?',
    options: ['Normal View', 'Slide Sorter View', 'Notes Page View', 'Reading View'],
    correctAnswer: 'Slide Sorter View',
    explanation: 'Slide Sorter View gives you a miniature view of all the slides in the presentation.',
    difficulty: 'Intermediate'
  },
  {
    id: '17',
    type: 'one-word',
    category: 'Microsoft Publisher',
    question: 'What is the primary focus of Microsoft Publisher? (Desktop ...)',
    correctAnswer: 'Publishing',
    explanation: 'Microsoft Publisher is a desktop publishing application.'
  },
  {
    id: '18',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is the intersection of a row and a column called?',
    options: ['Box', 'Grid', 'Cell', 'Table'],
    correctAnswer: 'Cell',
    explanation: 'A cell is the basic unit of a worksheet where you enter data.'
  },
  {
    id: '19',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'Which tool is used to browse files and folders in Windows?',
    options: ['Internet Explorer', 'File Explorer', 'Task Manager', 'Control Panel'],
    correctAnswer: 'File Explorer',
    explanation: 'File Explorer is the file management application used by Windows to browse folders and files.'
  },
  {
    id: '20',
    type: 'one-word',
    category: 'Windows OS',
    question: 'What is the bar at the bottom of the Windows screen called?',
    correctAnswer: 'Taskbar',
    explanation: 'The taskbar is the long horizontal bar at the bottom of your screen.'
  },
  {
    id: '21',
    type: 'multiple-choice',
    category: 'Microsoft Publisher',
    question: 'Which of these is Publisher most commonly used for?',
    options: ['Writing long novels', 'Complex data analysis', 'Creating brochures and flyers', 'Sending emails'],
    correctAnswer: 'Creating brochures and flyers',
    explanation: 'Publisher is designed for page layout and design tasks like flyers and brochures.'
  },
  {
    id: '22',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is the default file extension for a Microsoft Word document?',
    options: ['.txt', '.pdf', '.docx', '.xlsx'],
    correctAnswer: '.docx',
    explanation: 'Since Word 2007, .docx is the standard file extension for Word documents.'
  },
  {
    id: '23',
    type: 'one-word',
    category: 'Microsoft Excel',
    question: 'Which function in Excel is used to find the highest value in a range?',
    correctAnswer: 'MAX',
    explanation: 'The MAX function returns the largest value in a set of values.'
  },
  {
    id: '24',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'Which key is used to stop a PowerPoint presentation?',
    options: ['Esc', 'Enter', 'Space', 'Shift'],
    correctAnswer: 'Esc',
    explanation: 'Pressing the Escape (Esc) key will exit the slideshow view.'
  },
  {
    id: '25',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is an input device?',
    options: ['Monitor', 'Printer', 'Scanner', 'Speaker'],
    correctAnswer: 'Scanner',
    explanation: 'A scanner is an input device that converts physical documents into digital data.'
  },
  {
    id: '26',
    type: 'one-word',
    category: 'Networking',
    question: 'What does "LAN" stand for?',
    correctAnswer: 'Local Area Network',
    explanation: 'LAN stands for Local Area Network, which connects computers in a small area like a home or office.'
  },
  {
    id: '27',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is the term for software that is designed to damage or gain unauthorized access to a computer system?',
    options: ['Firmware', 'Malware', 'Shareware', 'Spyware'],
    correctAnswer: 'Malware',
    explanation: 'Malware (malicious software) is any software intentionally designed to cause disruption to a computer, server, client, or computer network.'
  },
  {
    id: '28',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'Which of these is a popular search engine?',
    options: ['Facebook', 'Google', 'WhatsApp', 'Instagram'],
    correctAnswer: 'Google',
    explanation: 'Google is the most widely used search engine in the world.'
  },
  {
    id: '29',
    type: 'one-word',
    category: 'Programming',
    question: 'What is the process of finding and fixing errors in code called?',
    correctAnswer: 'Debugging',
    explanation: 'Debugging is the process of identifying and removing errors from computer hardware or software.'
  },
  {
    id: '30',
    type: 'multiple-choice',
    category: 'General',
    question: 'Which of these is the largest unit of data storage?',
    options: ['Gigabyte', 'Megabyte', 'Terabyte', 'Kilobyte'],
    correctAnswer: 'Terabyte',
    explanation: 'A Terabyte (TB) is larger than a Gigabyte (GB), which is larger than a Megabyte (MB), which is larger than a Kilobyte (KB).'
  },
  {
    id: '31',
    type: 'one-word',
    category: 'Windows OS',
    question: 'What is the shortcut to open the Task Manager in Windows? (Ctrl + Shift + ...)',
    correctAnswer: 'Esc',
    explanation: 'Ctrl + Shift + Esc is the direct shortcut to open the Windows Task Manager.'
  },
  {
    id: '32',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of the following is a non-volatile storage device?',
    options: ['RAM', 'SRAM', 'Hard Disk Drive', 'Cache'],
    correctAnswer: 'Hard Disk Drive',
    explanation: 'Non-volatile storage retains data even when the power is turned off.'
  },
  {
    id: '33',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the main circuit board of a computer called?',
    options: ['CPU', 'Motherboard', 'Graphics Card', 'Sound Card'],
    correctAnswer: 'Motherboard',
    explanation: 'The motherboard is the primary circuit board that connects all components of a computer.'
  },
  {
    id: '34',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which port is commonly used to connect a monitor to a computer?',
    options: ['USB', 'HDMI', 'Ethernet', 'SATA'],
    correctAnswer: 'HDMI',
    explanation: 'HDMI (High-Definition Multimedia Interface) is a standard port for transmitting video and audio data.'
  },
  {
    id: '35',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What does SSD stand for?',
    options: ['Solid State Drive', 'Super Speed Drive', 'Static Storage Device', 'System Software Disk'],
    correctAnswer: 'Solid State Drive',
    explanation: 'An SSD is a type of storage device that uses flash memory for faster data access than traditional HDDs.'
  },
  {
    id: '36',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for cooling the CPU?',
    options: ['Power Supply', 'Heat Sink and Fan', 'Hard Drive', 'RAM'],
    correctAnswer: 'Heat Sink and Fan',
    explanation: 'Heat sinks and fans dissipate heat generated by the CPU to prevent overheating.'
  },
  {
    id: '37',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of the Power Supply Unit (PSU)?',
    options: ['To store data', 'To process instructions', 'To convert AC power to DC power', 'To display images'],
    correctAnswer: 'To convert AC power to DC power',
    explanation: 'The PSU converts alternating current (AC) from the wall outlet into direct current (DC) used by computer components.'
  },
  {
    id: '38',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is an example of an optical storage device?',
    options: ['Floppy Disk', 'DVD-ROM', 'USB Flash Drive', 'Magnetic Tape'],
    correctAnswer: 'DVD-ROM',
    explanation: 'Optical storage devices use lasers to read and write data on discs like CDs, DVDs, and Blu-rays.'
  },
  {
    id: '39',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What does BIOS stand for?',
    options: ['Basic Input Output System', 'Binary Input Output Software', 'Basic Integrated Operating System', 'Built-in Input Output Service'],
    correctAnswer: 'Basic Input Output System',
    explanation: 'BIOS is firmware used to perform hardware initialization during the booting process.'
  },
  {
    id: '40',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component handles the rendering of images and videos?',
    options: ['CPU', 'RAM', 'GPU', 'HDD'],
    correctAnswer: 'GPU',
    explanation: 'The Graphics Processing Unit (GPU) is specialized for rendering graphics and processing visual data.'
  },
  {
    id: '41',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the standard size for a desktop computer hard drive?',
    options: ['2.5 inches', '3.5 inches', '5.25 inches', '1.8 inches'],
    correctAnswer: '3.5 inches',
    explanation: 'Standard desktop HDDs are typically 3.5 inches, while laptop drives are usually 2.5 inches.'
  },
  {
    id: '42',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of RAM is commonly used in modern desktop computers?',
    options: ['DDR2', 'DDR3', 'DDR4', 'SDRAM'],
    correctAnswer: 'DDR4',
    explanation: 'DDR4 (Double Data Rate 4) is currently the most common type of RAM in modern desktops, though DDR5 is emerging.'
  },
  {
    id: '43',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of the CMOS battery on a motherboard?',
    options: ['To power the CPU', 'To keep the system clock running', 'To store user files', 'To cool the motherboard'],
    correctAnswer: 'To keep the system clock running',
    explanation: 'The CMOS battery provides power to the BIOS chip to maintain system settings and the real-time clock when the computer is off.'
  },
  {
    id: '44',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which expansion slot is most commonly used for modern graphics cards?',
    options: ['PCI', 'AGP', 'PCI Express x16', 'ISA'],
    correctAnswer: 'PCI Express x16',
    explanation: 'PCI Express (PCIe) x16 is the standard interface for high-performance graphics cards.'
  },
  {
    id: '45',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a network interface card (NIC)?',
    options: ['To process sound', 'To connect to a network', 'To store large files', 'To speed up the CPU'],
    correctAnswer: 'To connect to a network',
    explanation: 'A NIC allows a computer to connect to a local area network (LAN) or the internet.'
  },
  {
    id: '46',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a pointing device?',
    options: ['Keyboard', 'Mouse', 'Monitor', 'Printer'],
    correctAnswer: 'Mouse',
    explanation: 'A mouse is a pointing device that allows users to interact with a graphical user interface.'
  },
  {
    id: '47',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the primary function of a computer monitor?',
    options: ['To input data', 'To process data', 'To output visual information', 'To store data'],
    correctAnswer: 'To output visual information',
    explanation: 'A monitor is an output device that displays images, videos, and text generated by the computer.'
  },
  {
    id: '48',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which interface is used to connect internal hard drives to the motherboard?',
    options: ['USB', 'SATA', 'HDMI', 'VGA'],
    correctAnswer: 'SATA',
    explanation: 'SATA (Serial ATA) is the standard interface for connecting internal storage devices like HDDs and SSDs.'
  },
  {
    id: '49',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What does "overclocking" refer to?',
    options: ['Running a component at a higher speed than its factory setting', 'Cleaning the computer case', 'Installing more RAM', 'Updating the operating system'],
    correctAnswer: 'Running a component at a higher speed than its factory setting',
    explanation: 'Overclocking increases the clock rate of a component (like the CPU or GPU) to improve performance, though it generates more heat.'
  },
  {
    id: '50',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a tactile input device?',
    options: ['Webcam', 'Microphone', 'Keyboard', 'Speaker'],
    correctAnswer: 'Keyboard',
    explanation: 'A keyboard is a tactile input device used to enter text and commands.'
  },
  {
    id: '51',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a sound card?',
    options: ['To improve graphics', 'To process audio signals', 'To increase storage', 'To connect to the internet'],
    correctAnswer: 'To process audio signals',
    explanation: 'A sound card processes audio data and allows for the input and output of sound through speakers or microphones.'
  },
  {
    id: '52',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is often called "volatile memory"?',
    options: ['Hard Drive', 'ROM', 'RAM', 'Flash Drive'],
    correctAnswer: 'RAM',
    explanation: 'RAM is volatile memory because it loses its data when the power is turned off.'
  },
  {
    id: '53',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the role of the Northbridge chip on older motherboards?',
    options: ['To manage low-speed peripherals', 'To communicate between the CPU, RAM, and GPU', 'To power the motherboard', 'To store the BIOS'],
    correctAnswer: 'To communicate between the CPU, RAM, and GPU',
    explanation: 'The Northbridge traditionally handled high-speed communication between the CPU and memory/graphics, though its functions are now integrated into modern CPUs.'
  },
  {
    id: '54',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is an example of an external peripheral?',
    options: ['CPU', 'Motherboard', 'Printer', 'Internal SSD'],
    correctAnswer: 'Printer',
    explanation: 'A printer is an external device connected to a computer to perform a specific function (outputting hard copies).'
  },
  {
    id: '55',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a thermal paste?',
    options: ['To glue the CPU to the motherboard', 'To fill gaps between the CPU and heat sink for better heat transfer', 'To clean the computer', 'To insulate the CPU'],
    correctAnswer: 'To fill gaps between the CPU and heat sink for better heat transfer',
    explanation: 'Thermal paste improves the thermal conductivity between the CPU and the heat sink by filling microscopic air gaps.'
  },
  {
    id: '56',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which port is used for high-speed data transfer and is often found on Apple devices?',
    options: ['VGA', 'Thunderbolt', 'Parallel Port', 'PS/2'],
    correctAnswer: 'Thunderbolt',
    explanation: 'Thunderbolt is a high-speed hardware interface that combines data, video, and power into a single connector.'
  },
  {
    id: '57',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of an Uninterruptible Power Supply (UPS)?',
    options: ['To increase CPU speed', 'To provide backup power during a blackout', 'To cool the computer', 'To store large amounts of data'],
    correctAnswer: 'To provide backup power during a blackout',
    explanation: 'A UPS provides emergency power to a load when the input power source or mains power fails.'
  },
  {
    id: '58',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common form factor for motherboards?',
    options: ['ATX', 'USB', 'SATA', 'HDMI'],
    correctAnswer: 'ATX',
    explanation: 'ATX (Advanced Technology Extended) is a widely used motherboard form factor.'
  },
  {
    id: '59',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a plotter?',
    options: ['To scan documents', 'To print high-quality vector graphics', 'To store data', 'To process audio'],
    correctAnswer: 'To print high-quality vector graphics',
    explanation: 'A plotter is a specialized printer used for printing vector graphics, often used by architects and engineers.'
  },
  {
    id: '60',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of memory is used for the computer\'s cache?',
    options: ['DRAM', 'SRAM', 'ROM', 'Flash'],
    correctAnswer: 'SRAM',
    explanation: 'Static RAM (SRAM) is faster and more expensive than DRAM, making it ideal for CPU cache.'
  },
  {
    id: '61',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a KVM switch?',
    options: ['To connect multiple monitors to one PC', 'To control multiple computers with one keyboard, video, and mouse', 'To increase network speed', 'To backup data'],
    correctAnswer: 'To control multiple computers with one keyboard, video, and mouse',
    explanation: 'A KVM (Keyboard, Video, Mouse) switch allows a user to control multiple computers from a single set of peripherals.'
  },
  {
    id: '62',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a biometric input device?',
    options: ['Keyboard', 'Fingerprint Scanner', 'Monitor', 'Speaker'],
    correctAnswer: 'Fingerprint Scanner',
    explanation: 'A fingerprint scanner is a biometric device used for security and authentication.'
  },
  {
    id: '63',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a digitizer tablet?',
    options: ['To print photos', 'To convert hand-drawn images into digital format', 'To store music', 'To display 3D graphics'],
    correctAnswer: 'To convert hand-drawn images into digital format',
    explanation: 'A digitizer or graphics tablet allows users to draw by hand, capturing the strokes as digital data.'
  },
  {
    id: '64',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of connector is used for a standard wired telephone line?',
    options: ['RJ-45', 'RJ-11', 'USB-C', 'DisplayPort'],
    correctAnswer: 'RJ-11',
    explanation: 'RJ-11 is the standard connector for telephone lines, while RJ-45 is used for Ethernet cables.'
  },
  {
    id: '65',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a RAID controller?',
    options: ['To speed up the internet', 'To manage multiple hard drives for redundancy or performance', 'To cool the GPU', 'To process sound'],
    correctAnswer: 'To manage multiple hard drives for redundancy or performance',
    explanation: 'A RAID (Redundant Array of Independent Disks) controller manages a group of physical disk drives to act as a single logical unit.'
  },
  {
    id: '66',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of non-impact printer?',
    options: ['Dot Matrix', 'Daisy Wheel', 'Laser Printer', 'Line Printer'],
    correctAnswer: 'Laser Printer',
    explanation: 'Laser printers are non-impact printers that use a laser beam to produce an image on a drum.'
  },
  {
    id: '67',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a barcode reader?',
    options: ['To print barcodes', 'To read and translate barcode information into data', 'To store inventory', 'To design products'],
    correctAnswer: 'To read and translate barcode information into data',
    explanation: 'A barcode reader is an input device that scans barcodes and sends the data to a computer.'
  },
  {
    id: '68',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of an expansion card?',
    options: ['To increase the size of the computer case', 'To add new functionality or ports to a computer', 'To replace the motherboard', 'To clean the CPU'],
    correctAnswer: 'To add new functionality or ports to a computer',
    explanation: 'Expansion cards (like sound, network, or graphics cards) are plugged into motherboard slots to add features.'
  },
  {
    id: '69',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a characteristic of a Solid State Drive (SSD)?',
    options: ['Contains moving parts', 'Slower than an HDD', 'Uses flash memory', 'Requires a cooling fan'],
    correctAnswer: 'Uses flash memory',
    explanation: 'SSDs use flash memory and have no moving parts, making them faster and more durable than HDDs.'
  },
  {
    id: '70',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a microphone in a computer system?',
    options: ['To output sound', 'To convert sound waves into electrical signals (input)', 'To store audio files', 'To amplify sound'],
    correctAnswer: 'To convert sound waves into electrical signals (input)',
    explanation: 'A microphone is an input device that captures sound and converts it into a digital signal.'
  },
  {
    id: '71',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of monitor uses liquid crystals to display images?',
    options: ['CRT', 'LCD', 'OLED', 'Plasma'],
    correctAnswer: 'LCD',
    explanation: 'LCD (Liquid Crystal Display) uses liquid crystals to block or allow light to pass through pixels.'
  },
  {
    id: '72',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a webcam?',
    options: ['To print photos', 'To capture video and still images (input)', 'To display movies', 'To store videos'],
    correctAnswer: 'To capture video and still images (input)',
    explanation: 'A webcam is an input device used to capture real-time video or photos.'
  },
  {
    id: '73',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common interface for connecting a mouse or keyboard?',
    options: ['VGA', 'USB', 'SATA', 'Ethernet'],
    correctAnswer: 'USB',
    explanation: 'USB (Universal Serial Bus) is the most common interface for connecting peripherals like mice and keyboards.'
  },
  {
    id: '74',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a computer speaker?',
    options: ['To input sound', 'To convert electrical signals into sound waves (output)', 'To record audio', 'To process music'],
    correctAnswer: 'To convert electrical signals into sound waves (output)',
    explanation: 'Speakers are output devices that produce sound from the computer\'s audio signals.'
  },
  {
    id: '75',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for storing the computer\'s startup instructions?',
    options: ['RAM', 'ROM', 'Hard Drive', 'CPU'],
    correctAnswer: 'ROM',
    explanation: 'Read-Only Memory (ROM) stores the firmware (like BIOS) needed to start the computer.'
  },
  {
    id: '76',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a trackball?',
    options: ['To print documents', 'To act as a pointing device (input)', 'To store data', 'To display images'],
    correctAnswer: 'To act as a pointing device (input)',
    explanation: 'A trackball is an alternative to a mouse where the user rolls a ball to move the cursor.'
  },
  {
    id: '77',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of impact printer?',
    options: ['Inkjet', 'Laser', 'Dot Matrix', 'Thermal'],
    correctAnswer: 'Dot Matrix',
    explanation: 'Dot matrix printers are impact printers that use a print head to strike an inked ribbon.'
  },
  {
    id: '78',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a game controller?',
    options: ['To display games', 'To provide input for playing video games', 'To store game data', 'To process game graphics'],
    correctAnswer: 'To provide input for playing video games',
    explanation: 'Game controllers (like joysticks or pads) are input devices used to interact with games.'
  },
  {
    id: '79',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is used to read data from a memory card?',
    options: ['Card Reader', 'Scanner', 'Printer', 'Modem'],
    correctAnswer: 'Card Reader',
    explanation: 'A card reader is an input device used to access data stored on memory cards (like SD cards).'
  },
  {
    id: '80',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a projector?',
    options: ['To scan images', 'To display computer output on a large screen (output)', 'To store movies', 'To record video'],
    correctAnswer: 'To display computer output on a large screen (output)',
    explanation: 'A projector is an output device that projects images or video onto a large surface.'
  },
  {
    id: '81',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common storage capacity for a modern hard drive?',
    options: ['1 MB', '1 GB', '1 TB', '1 KB'],
    correctAnswer: '1 TB',
    explanation: 'Modern hard drives commonly have capacities in the Terabyte (TB) range.'
  },
  {
    id: '82',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a plotter?',
    options: ['To scan documents', 'To print high-quality vector graphics', 'To store data', 'To process audio'],
    correctAnswer: 'To print high-quality vector graphics',
    explanation: 'A plotter is a specialized printer used for printing vector graphics, often used by architects and engineers.'
  },
  {
    id: '83',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common form factor for computer power supplies?',
    options: ['ATX', 'ITX', 'SFX', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'ATX, ITX, and SFX are all common form factors for power supply units, depending on the case size.'
  },
  {
    id: '84',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a heat pipe in a laptop?',
    options: ['To transport data', 'To transfer heat away from the CPU/GPU', 'To provide power', 'To connect the screen'],
    correctAnswer: 'To transfer heat away from the CPU/GPU',
    explanation: 'Heat pipes are used in compact systems like laptops to efficiently move heat to a cooling fan.'
  },
  {
    id: '85',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of connector is used for modern SSDs in an M.2 slot?',
    options: ['SATA', 'NVMe', 'USB', 'PCIe'],
    correctAnswer: 'NVMe',
    explanation: 'NVMe (Non-Volatile Memory Express) is the protocol used by high-speed M.2 SSDs over the PCIe bus.'
  },
  {
    id: '86',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a VR headset in a computer system?',
    options: ['To print 3D models', 'To provide an immersive visual and auditory output (output)', 'To scan 3D objects', 'To store virtual data'],
    correctAnswer: 'To provide an immersive visual and auditory output (output)',
    explanation: 'A Virtual Reality (VR) headset is an output device that provides a 360-degree visual experience.'
  },
  {
    id: '87',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of flash memory card?',
    options: ['SD Card', 'microSD', 'CompactFlash', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'SD, microSD, and CompactFlash are all types of flash-based memory cards used in cameras and phones.'
  },
  {
    id: '88',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a surge protector?',
    options: ['To speed up the computer', 'To protect hardware from voltage spikes', 'To increase battery life', 'To improve internet speed'],
    correctAnswer: 'To protect hardware from voltage spikes',
    explanation: 'A surge protector prevents electrical surges from damaging sensitive computer components.'
  },
  {
    id: '89',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for converting digital signals to analog for speakers?',
    options: ['CPU', 'DAC (Digital-to-Analog Converter)', 'GPU', 'PSU'],
    correctAnswer: 'DAC (Digital-to-Analog Converter)',
    explanation: 'A DAC converts digital audio data into an analog signal that speakers can play.'
  },
  {
    id: '90',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a computer\'s "bus"?',
    options: ['To cool the system', 'To transport data between components', 'To provide power', 'To store files'],
    correctAnswer: 'To transport data between components',
    explanation: 'A bus is a communication system that transfers data between components inside a computer.'
  },
  {
    id: '91',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a characteristic of "ECC RAM"?',
    options: ['It is faster than normal RAM', 'It can detect and fix data corruption', 'It is cheaper than normal RAM', 'It is used only in gaming PCs'],
    correctAnswer: 'It can detect and fix data corruption',
    explanation: 'Error Correction Code (ECC) RAM is used in servers to prevent system crashes caused by memory errors.'
  },
  {
    id: '92',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "bridge" chip on a motherboard?',
    options: ['To connect the CPU to the case', 'To manage communication between different buses', 'To power the fans', 'To store the OS'],
    correctAnswer: 'To manage communication between different buses',
    explanation: 'Bridge chips (like the Northbridge and Southbridge) coordinate data flow between the CPU and other parts of the system.'
  },
  {
    id: '93',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common resolution for a modern computer monitor?',
    options: ['1920 x 1080', '800 x 600', '640 x 480', '320 x 240'],
    correctAnswer: '1920 x 1080',
    explanation: '1920 x 1080 (Full HD) is a standard resolution for modern monitors.'
  },
  {
    id: '94',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "heatsink"?',
    options: ['To store heat', 'To increase the surface area for cooling', 'To provide power', 'To process data'],
    correctAnswer: 'To increase the surface area for cooling',
    explanation: 'A heatsink is a passive heat exchanger that transfers heat from a component to the air.'
  },
  {
    id: '95',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of cable is used to connect a computer to a wired network?',
    options: ['HDMI', 'Ethernet (RJ-45)', 'VGA', 'USB'],
    correctAnswer: 'Ethernet (RJ-45)',
    explanation: 'Ethernet cables with RJ-45 connectors are the standard for wired networking.'
  },
  {
    id: '96',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "docking station" for a laptop?',
    options: ['To charge the battery only', 'To provide extra ports and desktop-like connectivity', 'To replace the laptop screen', 'To store the laptop'],
    correctAnswer: 'To provide extra ports and desktop-like connectivity',
    explanation: 'A docking station allows a laptop to easily connect to multiple peripherals like monitors and keyboards.'
  },
  {
    id: '97',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is an example of "Firmware"?',
    options: ['Windows 10', 'Microsoft Word', 'BIOS/UEFI', 'Google Chrome'],
    correctAnswer: 'BIOS/UEFI',
    explanation: 'Firmware is low-level software programmed into a hardware device (like the BIOS on a motherboard).'
  },
  {
    id: '98',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "modem"?',
    options: ['To print documents', 'To convert digital data to analog for transmission over phone lines', 'To store data', 'To cool the PC'],
    correctAnswer: 'To convert digital data to analog for transmission over phone lines',
    explanation: 'A modem (modulator-demodulator) converts data for transmission over communication lines.'
  },
  {
    id: '99',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of "Secondary Storage"?',
    options: ['RAM', 'CPU Cache', 'External Hard Drive', 'Registers'],
    correctAnswer: 'External Hard Drive',
    explanation: 'Secondary storage refers to non-volatile devices like hard drives and flash drives.'
  },
  {
    id: '100',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the role of a "Southbridge" chip?',
    options: ['To manage high-speed memory', 'To manage slower I/O functions like USB and SATA', 'To power the CPU', 'To render graphics'],
    correctAnswer: 'To manage slower I/O functions like USB and SATA',
    explanation: 'The Southbridge traditionally handles slower communication between the CPU and peripherals.'
  },
  {
    id: '101',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is an example of an "Output Device"?',
    options: ['Keyboard', 'Mouse', 'Printer', 'Microphone'],
    correctAnswer: 'Printer',
    explanation: 'A printer is an output device because it receives data from the computer and produces a physical copy.'
  },
  {
    id: '102',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of "VRAM"?',
    options: ['To store the OS', 'To store image data for the display', 'To speed up the internet', 'To backup files'],
    correctAnswer: 'To store image data for the display',
    explanation: 'Video RAM (VRAM) is specialized memory used by the GPU to store frames and textures.'
  },
  {
    id: '103',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which type of storage is "Cloud Storage" actually stored on?',
    options: ['In the air', 'On remote servers (HDDs/SSDs)', 'In the CPU', 'On your local RAM'],
    correctAnswer: 'On remote servers (HDDs/SSDs)',
    explanation: 'Cloud storage is data stored on physical servers in data centers around the world.'
  },
  {
    id: '104',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Touchpad"?',
    options: ['To display images', 'To act as a pointing device (input)', 'To print documents', 'To store data'],
    correctAnswer: 'To act as a pointing device (input)',
    explanation: 'A touchpad is an input device common on laptops that translates finger movement to cursor movement.'
  },
  {
    id: '105',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common connector for a laptop power adapter?',
    options: ['USB-C', 'Barrel Jack', 'MagSafe', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Laptops use various connectors like USB-C, proprietary barrel jacks, or magnetic connectors for power.'
  },
  {
    id: '106',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "Sound Bar"?',
    options: ['To record sound', 'To provide high-quality audio output (output)', 'To store music', 'To process audio'],
    correctAnswer: 'To provide high-quality audio output (output)',
    explanation: 'A sound bar is an external speaker system used for audio output.'
  },
  {
    id: '107',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of "Liquid Cooling"?',
    options: ['AIO (All-In-One)', 'Custom Loop', 'Submersion Cooling', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Liquid cooling uses a coolant to transfer heat away from components, available in various configurations.'
  },
  {
    id: '108',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Capture Card"?',
    options: ['To store photos', 'To record or stream video from another device', 'To increase CPU speed', 'To print documents'],
    correctAnswer: 'To record or stream video from another device',
    explanation: 'A capture card is a hardware device that converts video signals from external sources into digital data.'
  },
  {
    id: '109',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common speed for a modern HDD?',
    options: ['5400 RPM', '7200 RPM', '10000 RPM', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'HDD speeds are measured in Revolutions Per Minute (RPM), with 5400 and 7200 being standard.'
  },
  {
    id: '110',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "Mechanical Keyboard"?',
    options: ['To be quieter', 'To provide tactile feedback and durability with individual switches', 'To use less power', 'To be thinner'],
    correctAnswer: 'To provide tactile feedback and durability with individual switches',
    explanation: 'Mechanical keyboards use physical switches for each key, offering a distinct feel and longer lifespan.'
  },
  {
    id: '111',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for "Ray Tracing" in modern games?',
    options: ['CPU', 'GPU', 'RAM', 'SSD'],
    correctAnswer: 'GPU',
    explanation: 'Modern GPUs (like NVIDIA RTX series) have dedicated hardware for real-time ray tracing calculations.'
  },
  {
    id: '112',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Joystick"?',
    options: ['To output sound', 'To provide directional input for games or flight sims (input)', 'To store data', 'To display graphics'],
    correctAnswer: 'To provide directional input for games or flight sims (input)',
    explanation: 'A joystick is an input device consisting of a stick that pivots on a base and reports its angle or direction.'
  },
  {
    id: '113',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of "Motherboard Chipset"?',
    options: ['Intel Z790', 'AMD X670', 'Intel B760', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Chipsets define the features and compatibility of a motherboard.'
  },
  {
    id: '114',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "Dust Filter" in a computer case?',
    options: ['To block airflow', 'To prevent dust from entering and clogging components', 'To store extra screws', 'To improve Wi-Fi'],
    correctAnswer: 'To prevent dust from entering and clogging components',
    explanation: 'Dust filters help keep the interior of a computer clean, maintaining better cooling performance.'
  },
  {
    id: '115',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common connector for a "Modular Power Supply"?',
    options: ['24-pin ATX', '8-pin EPS', '6+2 pin PCIe', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Modular PSUs allow you to plug in only the cables you need for your build.'
  },
  {
    id: '116',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Graphics Tablet"?',
    options: ['To display images', 'To allow artists to draw with a stylus (input)', 'To print photos', 'To store digital art'],
    correctAnswer: 'To allow artists to draw with a stylus (input)',
    explanation: 'A graphics tablet is an input device used primarily by digital artists to draw by hand.'
  },
  {
    id: '117',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of "Computer Case"?',
    options: ['Full Tower', 'Mid Tower', 'Mini-ITX', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Computer cases come in various sizes (form factors) to accommodate different motherboard sizes.'
  },
  {
    id: '118',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "Wi-Fi Antenna"?',
    options: ['To store internet data', 'To capture and transmit wireless signals', 'To cool the router', 'To provide power'],
    correctAnswer: 'To capture and transmit wireless signals',
    explanation: 'Antennas are used to send and receive radio waves for wireless networking.'
  },
  {
    id: '119',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is used to "Digitize" physical photos?',
    options: ['Printer', 'Scanner', 'Monitor', 'Speaker'],
    correctAnswer: 'Scanner',
    explanation: 'A scanner is an input device that creates a digital image from a physical document or photo.'
  },
  {
    id: '120',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Headset"?',
    options: ['To only output sound', 'To provide both audio output and microphone input', 'To store music', 'To process video'],
    correctAnswer: 'To provide both audio output and microphone input',
    explanation: 'A headset combines headphones and a microphone into a single device.'
  },
  {
    id: '121',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common "Refresh Rate" for a gaming monitor?',
    options: ['60Hz', '144Hz', '240Hz', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Refresh rate is how many times per second the screen updates, with higher rates being smoother for gaming.'
  },
  {
    id: '122',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "SATA Power Cable"?',
    options: ['To transfer data', 'To provide power to HDDs and SSDs', 'To connect to the monitor', 'To power the CPU'],
    correctAnswer: 'To provide power to HDDs and SSDs',
    explanation: 'SATA power cables from the PSU provide electricity to internal storage drives.'
  },
  {
    id: '123',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for "Physical Memory" address translation?',
    options: ['MMU (Memory Management Unit)', 'GPU', 'HDD', 'PSU'],
    correctAnswer: 'MMU (Memory Management Unit)',
    explanation: 'The MMU is a hardware component that handles virtual-to-physical memory address translation.'
  },
  {
    id: '124',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Smart Card Reader"?',
    options: ['To read credit cards only', 'To read data from cards with embedded integrated circuits', 'To print business cards', 'To store contacts'],
    correctAnswer: 'To read data from cards with embedded integrated circuits',
    explanation: 'Smart card readers are used for security, identification, and payment systems.'
  },
  {
    id: '125',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a type of "Case Fan"?',
    options: ['Intake Fan', 'Exhaust Fan', 'Blower Fan', 'All of the above'],
    correctAnswer: 'All of the above',
    explanation: 'Fans are used to move air through a computer case to keep components cool.'
  },
  {
    id: '126',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "USB Hub"?',
    options: ['To speed up USB ports', 'To provide extra USB ports from a single connection', 'To charge devices only', 'To store files'],
    correctAnswer: 'To provide extra USB ports from a single connection',
    explanation: 'A USB hub expands a single USB port into several so that there are more ports available.'
  },
  {
    id: '127',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is used to "Cool" the VRM (Voltage Regulator Module)?',
    options: ['CPU Cooler', 'VRM Heatsink', 'RAM Fan', 'HDD Cooler'],
    correctAnswer: 'VRM Heatsink',
    explanation: 'VRMs generate heat while converting power for the CPU; heatsinks help dissipate this heat.'
  },
  {
    id: '128',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the function of a "Barcode Scanner"?',
    options: ['To print barcodes', 'To read optical barcodes (input)', 'To design products', 'To store inventory'],
    correctAnswer: 'To read optical barcodes (input)',
    explanation: 'A barcode scanner is an input device that reads printed barcodes and decodes the data.'
  },
  {
    id: '129',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which of these is a common "Aspect Ratio" for a widescreen monitor?',
    options: ['4:3', '16:9', '21:9', 'Both 16:9 and 21:9'],
    correctAnswer: 'Both 16:9 and 21:9',
    explanation: '16:9 is the standard widescreen ratio, while 21:9 is used for ultra-widescreen monitors.'
  },
  {
    id: '130',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the purpose of a "PCIe Riser Cable"?',
    options: ['To increase PCIe speed', 'To allow a GPU to be mounted vertically or away from the motherboard', 'To provide extra power', 'To connect to the monitor'],
    correctAnswer: 'To allow a GPU to be mounted vertically or away from the motherboard',
    explanation: 'Riser cables extend the PCIe slot, often used for aesthetic mounting or in small form factor cases.'
  },
  {
    id: '131',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for "Haptic Feedback" in a controller?',
    options: ['Vibration Motor', 'Speaker', 'LED', 'Battery'],
    correctAnswer: 'Vibration Motor',
    explanation: 'Small motors inside controllers create vibrations to provide tactile feedback to the player.'
  },
  {
    id: '132',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is the function of a "Device Driver"?',
    options: ['To speed up the computer', 'To allow the OS to communicate with hardware', 'To protect against viruses', 'To edit photos'],
    correctAnswer: 'To allow the OS to communicate with hardware',
    explanation: 'Device drivers are specialized software that allow the operating system to interact with hardware devices.'
  },
  {
    id: '133',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What does "DNS" stand for?',
    options: ['Digital Network Service', 'Domain Name System', 'Data Node Server', 'Dynamic Network Storage'],
    correctAnswer: 'Domain Name System',
    explanation: 'DNS translates human-readable domain names (like google.com) into IP addresses.'
  },
  {
    id: '134',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'Which of these is a secure version of HTTP?',
    options: ['HTTP2', 'HTTPS', 'SHTTP', 'HTTP+'],
    correctAnswer: 'HTTPS',
    explanation: 'HTTPS (Hypertext Transfer Protocol Secure) uses encryption to secure data transmission.'
  },
  {
    id: '135',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Variable" in programming?',
    options: ['A type of error', 'A container for storing data values', 'A hardware component', 'A styling rule'],
    correctAnswer: 'A container for storing data values',
    explanation: 'Variables are used in programming to store and manipulate data.'
  },
  {
    id: '136',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is the "Ribbon" in Microsoft Word?',
    options: ['A decorative element', 'The set of toolbars at the top of the window', 'A type of font', 'A printing setting'],
    correctAnswer: 'The set of toolbars at the top of the window',
    explanation: 'The Ribbon is the primary user interface element in Office apps, containing tabs and commands.'
  },
  {
    id: '137',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'Which function is used to add up a range of cells in Excel?',
    options: ['ADD()', 'TOTAL()', 'SUM()', 'COUNT()'],
    correctAnswer: 'SUM()',
    explanation: 'The SUM function adds all the numbers in a range of cells.'
  },
  {
    id: '138',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is a "Transition" in PowerPoint?',
    options: ['A type of slide layout', 'The visual effect that occurs when moving from one slide to the next', 'A way to save the file', 'A type of animation for text'],
    correctAnswer: 'The visual effect that occurs when moving from one slide to the next',
    explanation: 'Transitions are effects applied to the movement between slides.'
  },
  {
    id: '139',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is the "Recycle Bin" used for in Windows?',
    options: ['To store important files', 'To temporarily hold deleted files', 'To clean the hard drive', 'To install new software'],
    correctAnswer: 'To temporarily hold deleted files',
    explanation: 'Deleted files are moved to the Recycle Bin, where they can be restored or permanently deleted.'
  },
  {
    id: '140',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "GUI" stand for?',
    options: ['General User Interface', 'Graphical User Interface', 'Global Unit Integration', 'Graphic Universal Icon'],
    correctAnswer: 'Graphical User Interface',
    explanation: 'A GUI allows users to interact with electronic devices through graphical icons and visual indicators.'
  },
  {
    id: '141',
    type: 'multiple-choice',
    category: 'Software',
    question: 'Which of these is an example of "Open Source" software?',
    options: ['Microsoft Windows', 'Adobe Photoshop', 'Mozilla Firefox', 'macOS'],
    correctAnswer: 'Mozilla Firefox',
    explanation: 'Open source software has source code that anyone can inspect, modify, and enhance.'
  },
  {
    id: '142',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "Firewall" used for?',
    options: ['To cool the server', 'To monitor and control incoming and outgoing network traffic', 'To speed up the internet', 'To store passwords'],
    correctAnswer: 'To monitor and control incoming and outgoing network traffic',
    explanation: 'A firewall is a security system that controls network traffic based on predetermined security rules.'
  },
  {
    id: '143',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is a "Cookie" in the context of web browsing?',
    options: ['A small piece of data stored on the user\'s computer by the web browser', 'A type of virus', 'A hardware component', 'A fast internet connection'],
    correctAnswer: 'A small piece of data stored on the user\'s computer by the web browser',
    explanation: 'Cookies are used to remember stateful information or to record the user\'s browsing activity.'
  },
  {
    id: '144',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Loop" in programming?',
    options: ['A type of error', 'A sequence of instructions that is continually repeated until a certain condition is reached', 'A hardware connection', 'A way to save code'],
    correctAnswer: 'A sequence of instructions that is continually repeated until a certain condition is reached',
    explanation: 'Loops are used to repeat a block of code multiple times.'
  },
  {
    id: '145',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'Which feature in Word automatically corrects common spelling errors?',
    options: ['AutoFormat', 'AutoCorrect', 'SpellCheck', 'Grammarly'],
    correctAnswer: 'AutoCorrect',
    explanation: 'AutoCorrect automatically fixes common typos and misspelled words as you type.'
  },
  {
    id: '146',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Relative Reference" in Excel?',
    options: ['A reference that stays the same when copied', 'A reference that changes based on the relative position of rows and columns', 'A reference to another file', 'A reference to a family member'],
    correctAnswer: 'A reference that changes based on the relative position of rows and columns',
    explanation: 'By default, cell references in Excel are relative.'
  },
  {
    id: '147',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is a "Slide Master" in PowerPoint?',
    options: ['The person presenting the slides', 'A slide that stores information about the theme and layouts of a presentation', 'The first slide in a deck', 'A tool for printing slides'],
    correctAnswer: 'A slide that stores information about the theme and layouts of a presentation',
    explanation: 'The Slide Master controls the look of the entire presentation, including fonts, colors, and backgrounds.'
  },
  {
    id: '148',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is the "Control Panel" used for in Windows?',
    options: ['To play games', 'To change system settings and configurations', 'To browse the internet', 'To write documents'],
    correctAnswer: 'To change system settings and configurations',
    explanation: 'The Control Panel provides a central location for managing Windows settings.'
  },
  {
    id: '149',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "PDF" stand for?',
    options: ['Personal Data File', 'Portable Document Format', 'Printable Digital Folder', 'Primary Document File'],
    correctAnswer: 'Portable Document Format',
    explanation: 'PDF is a file format used to present documents in a manner independent of application software, hardware, and operating systems.'
  },
  {
    id: '150',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Firmware"?',
    options: ['Software that is hard to use', 'Permanent software programmed into a read-only memory', 'Software for a farm', 'A type of spreadsheet'],
    correctAnswer: 'Permanent software programmed into a read-only memory',
    explanation: 'Firmware provides low-level control for a device\'s specific hardware.'
  },
  {
    id: '151',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "MAC Address"?',
    options: ['An address for Apple computers only', 'A unique identifier assigned to a network interface controller', 'A type of IP address', 'A physical location'],
    correctAnswer: 'A unique identifier assigned to a network interface controller',
    explanation: 'Media Access Control (MAC) addresses are used as a network address for most IEEE 802 network technologies.'
  },
  {
    id: '152',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is "Phishing"?',
    options: ['A way to catch fish online', 'A fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity', 'A type of fast internet', 'A social media trend'],
    correctAnswer: 'A fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity',
    explanation: 'Phishing is a common form of cyberattack.'
  },
  {
    id: '153',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is an "Algorithm"?',
    options: ['A type of computer', 'A step-by-step procedure for solving a problem or performing a task', 'A programming language', 'A mathematical error'],
    correctAnswer: 'A step-by-step procedure for solving a problem or performing a task',
    explanation: 'Algorithms are the foundation of computer programming and data processing.'
  },
  {
    id: '154',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'Which feature allows you to create multiple documents (like letters) with different recipient information?',
    options: ['Mail Merge', 'AutoText', 'Macros', 'Templates'],
    correctAnswer: 'Mail Merge',
    explanation: 'Mail Merge is used to create personalized letters, labels, and envelopes in bulk.'
  },
  {
    id: '155',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "PivotTable" used for in Excel?',
    options: ['To draw charts only', 'To summarize, analyze, explore, and present summary data', 'To protect the worksheet', 'To sort data alphabetically'],
    correctAnswer: 'To summarize, analyze, explore, and present summary data',
    explanation: 'PivotTables are powerful tools for data analysis and summarization.'
  },
  {
    id: '156',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "Presenter View" in PowerPoint?',
    options: ['A view for the audience only', 'A special view for the person giving the presentation that shows notes and upcoming slides', 'A way to edit slides', 'A tool for recording audio'],
    correctAnswer: 'A special view for the person giving the presentation that shows notes and upcoming slides',
    explanation: 'Presenter View helps the speaker manage the presentation more effectively.'
  },
  {
    id: '157',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Windows Hello"?',
    options: ['A greeting when you start the PC', 'A biometric sign-in feature', 'A new version of Windows', 'A social media app'],
    correctAnswer: 'A biometric sign-in feature',
    explanation: 'Windows Hello allows users to sign in using facial recognition, fingerprint, or PIN.'
  },
  {
    id: '158',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "RAM" stand for?',
    options: ['Read Access Memory', 'Random Access Memory', 'Real-time Access Module', 'Rapid Analysis Method'],
    correctAnswer: 'Random Access Memory',
    explanation: 'RAM is the main memory in a computer, used for temporary data storage.'
  },
  {
    id: '159',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is a "Beta" version of software?',
    options: ['The final version', 'A pre-release version for testing', 'A version for mobile only', 'A paid version'],
    correctAnswer: 'A pre-release version for testing',
    explanation: 'Beta software is released to a limited audience for testing and feedback before the final release.'
  },
  {
    id: '160',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "Proxy Server"?',
    options: ['A server that stores backups', 'A server that acts as an intermediary for requests from clients', 'A type of router', 'A fast internet connection'],
    correctAnswer: 'A server that acts as an intermediary for requests from clients',
    explanation: 'Proxy servers can provide anonymity, security, and performance benefits.'
  },
  {
    id: '161',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is "Spam"?',
    options: ['A type of canned meat only', 'Unsolicited or junk email', 'A fast way to send messages', 'A social media platform'],
    correctAnswer: 'Unsolicited or junk email',
    explanation: 'Spam is the use of electronic messaging systems to send unsolicited bulk messages.'
  },
  {
    id: '162',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Compiler"?',
    options: ['A person who writes code', 'A program that translates source code into machine code', 'A type of hardware', 'A way to save files'],
    correctAnswer: 'A program that translates source code into machine code',
    explanation: 'Compilers are essential for running programs written in high-level languages.'
  },
  {
    id: '163',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "Track Changes" used for in Word?',
    options: ['To see how many words you typed', 'To record every edit made to a document', 'To change the font automatically', 'To print the document'],
    correctAnswer: 'To record every edit made to a document',
    explanation: 'Track Changes is useful for collaboration and reviewing edits.'
  },
  {
    id: '164',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is "Conditional Formatting" in Excel?',
    options: ['Formatting that only works on weekends', 'Formatting that changes based on the value of a cell', 'A way to hide cells', 'A type of chart'],
    correctAnswer: 'Formatting that changes based on the value of a cell',
    explanation: 'Conditional formatting helps visualize data by highlighting cells that meet certain criteria.'
  },
  {
    id: '165',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is an "Animation" in PowerPoint?',
    options: ['A cartoon movie', 'A visual effect applied to individual items on a slide', 'A way to save the file', 'A type of slide layout'],
    correctAnswer: 'A visual effect applied to individual items on a slide',
    explanation: 'Animations control how objects (like text or images) appear, move, or disappear on a slide.'
  },
  {
    id: '166',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "BitLocker" in Windows?',
    options: ['A tool for cleaning the drive', 'A full-disk encryption feature', 'A way to speed up the PC', 'A type of wallpaper'],
    correctAnswer: 'A full-disk encryption feature',
    explanation: 'BitLocker protects data by providing encryption for entire volumes.'
  },
  {
    id: '167',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "URL" stand for?',
    options: ['Universal Resource Locator', 'Uniform Resource Locator', 'Unified Resource Link', 'User Remote Link'],
    correctAnswer: 'Uniform Resource Locator',
    explanation: 'A URL is the address of a resource on the internet.'
  },
  {
    id: '168',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Cloud Computing"?',
    options: ['Computing done in the sky', 'The delivery of computing services over the internet', 'A type of weather app', 'A way to cool computers'],
    correctAnswer: 'The delivery of computing services over the internet',
    explanation: 'Cloud computing allows users to access servers, storage, and databases over the internet.'
  },
  {
    id: '169',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "VPN"?',
    options: ['A very private network', 'Virtual Private Network', 'Visual Processing Node', 'Variable Power Network'],
    correctAnswer: 'Virtual Private Network',
    explanation: 'A VPN creates a secure, encrypted connection over a less secure network like the internet.'
  },
  {
    id: '170',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is "Bandwidth"?',
    options: ['The physical size of a cable', 'The maximum rate of data transfer across a given path', 'The number of people online', 'A type of music band'],
    correctAnswer: 'The maximum rate of data transfer across a given path',
    explanation: 'Bandwidth determines how much data can be sent over a connection in a given amount of time.'
  },
  {
    id: '171',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is "Syntax" in programming?',
    options: ['A type of tax', 'The set of rules that defines the combinations of symbols that are considered to be correctly structured programs', 'A programming language', 'A mathematical error'],
    correctAnswer: 'The set of rules that defines the combinations of symbols that are considered to be correctly structured programs',
    explanation: 'Syntax rules must be followed for code to be valid and executable.'
  },
  {
    id: '172',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is a "Style" in Microsoft Word?',
    options: ['A way to dress up', 'A collection of formatting characteristics that you can apply to text', 'A type of font only', 'A printing setting'],
    correctAnswer: 'A collection of formatting characteristics that you can apply to text',
    explanation: 'Styles help maintain consistency and allow for quick formatting changes across a document.'
  },
  {
    id: '173',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is an "Absolute Reference" in Excel?',
    options: ['A reference that changes when copied', 'A reference that remains fixed even if the formula is moved or copied', 'A reference to a hidden cell', 'A reference to the entire workbook'],
    correctAnswer: 'A reference that remains fixed even if the formula is moved or copied',
    explanation: 'Absolute references use dollar signs (e.g., $A$1) to lock the cell reference.'
  },
  {
    id: '174',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "SmartArt" in PowerPoint?',
    options: ['A way to draw with a mouse', 'A visual representation of information and ideas', 'A type of animation', 'A tool for editing photos'],
    correctAnswer: 'A visual representation of information and ideas',
    explanation: 'SmartArt allows you to quickly create professional-looking diagrams and charts.'
  },
  {
    id: '175',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Windows Defender"?',
    options: ['A person who fixes Windows', 'The built-in antivirus and security software in Windows', 'A way to lock the screen', 'A type of firewall only'],
    correctAnswer: 'The built-in antivirus and security software in Windows',
    explanation: 'Windows Defender provides real-time protection against malware and other threats.'
  },
  {
    id: '176',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "CPU" stand for?',
    options: ['Central Processing Unit', 'Computer Processing Unit', 'Central Power Unit', 'Core Processing Unit'],
    correctAnswer: 'Central Processing Unit',
    explanation: 'The CPU is the primary component of a computer that performs most of the processing.'
  },
  {
    id: '177',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "SaaS"?',
    options: ['Software as a Service', 'System as a Service', 'Software and a Service', 'Secure and Safe Software'],
    correctAnswer: 'Software as a Service',
    explanation: 'SaaS is a software licensing and delivery model in which software is licensed on a subscription basis and is centrally hosted.'
  },
  {
    id: '178',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "Switch" in networking?',
    options: ['A light switch', 'A device that connects devices on a computer network by using packet switching', 'A type of router', 'A way to turn off the internet'],
    correctAnswer: 'A device that connects devices on a computer network by using packet switching',
    explanation: 'Switches are used to connect multiple devices within a single network.'
  },
  {
    id: '179',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is an "IP Address"?',
    options: ['A physical address', 'A numerical label assigned to each device connected to a computer network', 'A type of email address', 'A website name'],
    correctAnswer: 'A numerical label assigned to each device connected to a computer network',
    explanation: 'IP addresses serve two main functions: host or network interface identification and location addressing.'
  },
  {
    id: '180',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Function" in programming?',
    options: ['A type of error', 'A block of organized, reusable code that is used to perform a single, related action', 'A mathematical constant', 'A way to save files'],
    correctAnswer: 'A block of organized, reusable code that is used to perform a single, related action',
    explanation: 'Functions help make code more modular and readable.'
  },
  {
    id: '181',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "WordArt" in Microsoft Word?',
    options: ['A way to draw pictures', 'A feature that allows you to create decorative text', 'A type of font only', 'A tool for editing photos'],
    correctAnswer: 'A feature that allows you to create decorative text',
    explanation: 'WordArt can be used to add special effects to text, such as shadows, outlines, and gradients.'
  },
  {
    id: '182',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Workbook" in Excel?',
    options: ['A single sheet of paper', 'An Excel file that contains one or more worksheets', 'A type of chart', 'A printing setting'],
    correctAnswer: 'An Excel file that contains one or more worksheets',
    explanation: 'A workbook is the entire Excel file.'
  },
  {
    id: '183',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "Slide Sorter" view used for?',
    options: ['To edit individual slides', 'To see all slides as thumbnails and easily reorder them', 'To present the slides', 'To print the slides'],
    correctAnswer: 'To see all slides as thumbnails and easily reorder them',
    explanation: 'Slide Sorter view is ideal for organizing the flow of your presentation.'
  },
  {
    id: '184',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Action Center" in Windows?',
    options: ['A place to play action games', 'A central location for notifications and quick actions', 'A way to speed up the PC', 'A type of firewall'],
    correctAnswer: 'A central location for notifications and quick actions',
    explanation: 'The Action Center provides quick access to settings like Wi-Fi, Bluetooth, and system notifications.'
  },
  {
    id: '185',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "USB" stand for?',
    options: ['Universal Serial Bus', 'Unified Serial Bus', 'Universal System Bus', 'Unified System Bus'],
    correctAnswer: 'Universal Serial Bus',
    explanation: 'USB is a standard for connecting peripherals to computers.'
  },
  {
    id: '186',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Malware"?',
    options: ['Software that is hard to install', 'Software designed to damage or gain unauthorized access to a computer system', 'A type of spreadsheet', 'A way to speed up the PC'],
    correctAnswer: 'Software designed to damage or gain unauthorized access to a computer system',
    explanation: 'Malware includes viruses, worms, trojans, and spyware.'
  },
  {
    id: '187',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "Router"?',
    options: ['A device that prints documents', 'A device that forwards data packets between computer networks', 'A type of monitor', 'A way to store files'],
    correctAnswer: 'A device that forwards data packets between computer networks',
    explanation: 'Routers direct traffic on the internet and within local networks.'
  },
  {
    id: '188',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is "E-commerce"?',
    options: ['Electronic communication', 'The buying and selling of goods and services over the internet', 'A type of email', 'A social media platform'],
    correctAnswer: 'The buying and selling of goods and services over the internet',
    explanation: 'E-commerce allows businesses and consumers to trade online.'
  },
  {
    id: '189',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Bug" in programming?',
    options: ['An insect in the computer', 'An error, flaw, or fault in a computer program or system', 'A type of hardware', 'A way to save code'],
    correctAnswer: 'An error, flaw, or fault in a computer program or system',
    explanation: 'Bugs can cause programs to produce incorrect results or behave in unintended ways.'
  },
  {
    id: '190',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "Find and Replace" used for in Word?',
    options: ['To find a lost file', 'To search for specific text and replace it with something else', 'To change the font automatically', 'To print the document'],
    correctAnswer: 'To search for specific text and replace it with something else',
    explanation: 'Find and Replace is a powerful tool for making bulk changes to a document.'
  },
  {
    id: '191',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Cell" in Excel?',
    options: ['A small room', 'The intersection of a row and a column', 'A type of chart', 'A printing setting'],
    correctAnswer: 'The intersection of a row and a column',
    explanation: 'Cells are the basic building blocks of an Excel worksheet.'
  },
  {
    id: '192',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "Notes Page" view used for?',
    options: ['To see the slide and its associated speaker notes', 'To see all slides as thumbnails', 'To present the slides', 'To print the slides only'],
    correctAnswer: 'To see the slide and its associated speaker notes',
    explanation: 'Notes Page view allows you to see how your speaker notes will look when printed.'
  },
  {
    id: '193',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Task View" in Windows?',
    options: ['A way to see what your friends are doing', 'A feature that allows you to see all open windows and create virtual desktops', 'A type of firewall', 'A way to speed up the PC'],
    correctAnswer: 'A feature that allows you to see all open windows and create virtual desktops',
    explanation: 'Task View helps you manage multiple open applications and organize your workspace.'
  },
  {
    id: '194',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "LCD" stand for?',
    options: ['Liquid Crystal Display', 'Light Crystal Display', 'Liquid Compact Display', 'Light Compact Display'],
    correctAnswer: 'Liquid Crystal Display',
    explanation: 'LCD is a common technology used for computer monitors and television screens.'
  },
  {
    id: '195',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Shareware"?',
    options: ['Software that is free to use forever', 'Software that is provided free of charge on a trial basis', 'A type of spreadsheet', 'A way to speed up the PC'],
    correctAnswer: 'Software that is provided free of charge on a trial basis',
    explanation: 'Shareware is often used to allow users to try software before they buy it.'
  },
  {
    id: '196',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is "Wi-Fi"?',
    options: ['A type of cable', 'A wireless networking technology that allows devices to communicate over a wireless signal', 'A type of router', 'A way to store files'],
    correctAnswer: 'A wireless networking technology that allows devices to communicate over a wireless signal',
    explanation: 'Wi-Fi is based on the IEEE 802.11 family of standards.'
  },
  {
    id: '197',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is a "Web Browser"?',
    options: ['A person who looks at websites', 'A software application for accessing information on the World Wide Web', 'A type of email', 'A social media platform'],
    correctAnswer: 'A software application for accessing information on the World Wide Web',
    explanation: 'Examples of web browsers include Google Chrome, Mozilla Firefox, and Safari.'
  },
  {
    id: '198',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is "Debugging"?',
    options: ['Removing insects from the computer', 'The process of finding and resolving bugs within computer programs', 'A type of hardware', 'A way to save code'],
    correctAnswer: 'The process of finding and resolving bugs within computer programs',
    explanation: 'Debugging is a critical part of the software development process.'
  },
  {
    id: '199',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "Header and Footer" used for in Word?',
    options: ['To add a title to the document only', 'To add information (like page numbers) to the top and bottom of every page', 'To change the font automatically', 'To print the document'],
    correctAnswer: 'To add information (like page numbers) to the top and bottom of every page',
    explanation: 'Headers and footers are useful for consistent document branding and navigation.'
  },
  {
    id: '200',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Formula" in Excel?',
    options: ['A type of baby food', 'An expression which calculates the value of a cell', 'A type of chart', 'A printing setting'],
    correctAnswer: 'An expression which calculates the value of a cell',
    explanation: 'Formulas are the heart of Excel\'s data processing capabilities.'
  },
  {
    id: '201',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "Slide Show" view used for?',
    options: ['To edit slides', 'To present the slides to an audience', 'To see all slides as thumbnails', 'To print the slides'],
    correctAnswer: 'To present the slides to an audience',
    explanation: 'Slide Show view takes up the entire screen and allows you to present your work.'
  },
  {
    id: '202',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "File Explorer" in Windows?',
    options: ['A way to browse the internet', 'A file manager application that allows you to browse and manage files and folders', 'A type of firewall', 'A way to speed up the PC'],
    correctAnswer: 'A file manager application that allows you to browse and manage files and folders',
    explanation: 'File Explorer is the primary tool for interacting with the file system in Windows.'
  },
  {
    id: '203',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "SSD" stand for?',
    options: ['Solid State Drive', 'Super Speed Drive', 'Static Storage Device', 'System Software Disk'],
    correctAnswer: 'Solid State Drive',
    explanation: 'SSDs are faster and more reliable than traditional hard drives.'
  },
  {
    id: '204',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Open Source" software?',
    options: ['Software that is free to use only', 'Software with source code that anyone can inspect, modify, and enhance', 'A type of spreadsheet', 'A way to speed up the PC'],
    correctAnswer: 'Software with source code that anyone can inspect, modify, and enhance',
    explanation: 'Open source software promotes collaboration and transparency.'
  },
  {
    id: '205',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is an "Ethernet" cable?',
    options: ['A type of power cable', 'A cable used for high-speed wired networking', 'A type of monitor cable', 'A way to store files'],
    correctAnswer: 'A cable used for high-speed wired networking',
    explanation: 'Ethernet cables are the standard for connecting devices in a local area network.'
  },
  {
    id: '206',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is a "Search Engine"?',
    options: ['A person who looks for things', 'A software system that is designed to carry out web searches', 'A type of email', 'A social media platform'],
    correctAnswer: 'A software system that is designed to carry out web searches',
    explanation: 'Examples of search engines include Google, Bing, and DuckDuckGo.'
  },
  {
    id: '207',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "String" in programming?',
    options: ['A type of thread', 'A sequence of characters', 'A mathematical number', 'A hardware component'],
    correctAnswer: 'A sequence of characters',
    explanation: 'Strings are used to represent text in computer programs.'
  },
  {
    id: '208',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "Orientation" in Word?',
    options: ['The direction of the text', 'The layout of the page (Portrait or Landscape)', 'The font size', 'The language of the document'],
    correctAnswer: 'The layout of the page (Portrait or Landscape)',
    explanation: 'Orientation determines whether the page is taller than it is wide (Portrait) or wider than it is tall (Landscape).'
  },
  {
    id: '209',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Range" in Excel?',
    options: ['A type of mountain', 'A group of two or more cells', 'A type of chart', 'A printing setting'],
    correctAnswer: 'A group of two or more cells',
    explanation: 'A range can be a single cell, a row, a column, or a block of cells.'
  },
  {
    id: '210',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "Slide Show" mode?',
    options: ['A mode for editing slides', 'A mode for presenting slides to an audience', 'A mode for printing slides', 'A mode for saving slides'],
    correctAnswer: 'A mode for presenting slides to an audience',
    explanation: 'Slide Show mode displays your slides full-screen for a presentation.'
  },
  {
    id: '211',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Cortana" in Windows?',
    options: ['A type of virus', 'A virtual assistant', 'A new version of Windows', 'A social media app'],
    correctAnswer: 'A virtual assistant',
    explanation: 'Cortana is a virtual assistant developed by Microsoft for Windows.'
  },
  {
    id: '212',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "HTML" stand for?',
    options: ['HyperText Markup Language', 'HighText Markup Language', 'Hyperlink Text Markup Language', 'HyperText Marking Language'],
    correctAnswer: 'HyperText Markup Language',
    explanation: 'HTML is the standard markup language for creating web pages.'
  },
  {
    id: '213',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Freeware"?',
    options: ['Software that is free to use forever', 'Software that is provided free of charge', 'A type of spreadsheet', 'A way to speed up the PC'],
    correctAnswer: 'Software that is provided free of charge',
    explanation: 'Freeware is software that is available for use at no monetary cost.'
  },
  {
    id: '214',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "Hub" in networking?',
    options: ['A central point for connecting devices on a network', 'A type of router', 'A way to store files', 'A type of monitor'],
    correctAnswer: 'A central point for connecting devices on a network',
    explanation: 'A hub is a basic networking device that connects multiple computers or other network devices together.'
  },
  {
    id: '215',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is a "Domain Name"?',
    options: ['The name of a person', 'The address of a website (e.g., google.com)', 'A type of email', 'A social media platform'],
    correctAnswer: 'The address of a website (e.g., google.com)',
    explanation: 'Domain names are used to identify one or more IP addresses.'
  },
  {
    id: '216',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Boolean" in programming?',
    options: ['A type of number', 'A data type that has one of two possible values (usually true or false)', 'A sequence of characters', 'A hardware component'],
    correctAnswer: 'A data type that has one of two possible values (usually true or false)',
    explanation: 'Booleans are used for logical operations and decision-making in code.'
  },
  {
    id: '217',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "Line Spacing" in Word?',
    options: ['The space between words', 'The amount of vertical space between lines of text', 'The space between paragraphs', 'The space between characters'],
    correctAnswer: 'The amount of vertical space between lines of text',
    explanation: 'Line spacing can be adjusted to improve the readability of a document.'
  },
  {
    id: '218',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Worksheet" in Excel?',
    options: ['A single page in a workbook', 'The entire Excel file', 'A type of chart', 'A printing setting'],
    correctAnswer: 'A single page in a workbook',
    explanation: 'A workbook can contain multiple worksheets.'
  },
  {
    id: '219',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is a "Layout" in PowerPoint?',
    options: ['The design of the slide', 'The arrangement of elements on a slide', 'The color of the slide', 'The font of the slide'],
    correctAnswer: 'The arrangement of elements on a slide',
    explanation: 'Layouts contain placeholders for text, images, and other content.'
  },
  {
    id: '220',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Snap Assist" in Windows?',
    options: ['A way to take photos', 'A feature that helps you arrange open windows on your screen', 'A type of firewall', 'A way to speed up the PC'],
    correctAnswer: 'A feature that helps you arrange open windows on your screen',
    explanation: 'Snap Assist allows you to quickly organize your workspace by snapping windows to the sides or corners of the screen.'
  },
  {
    id: '221',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "GPU" stand for?',
    options: ['Graphics Processing Unit', 'General Processing Unit', 'Graphics Power Unit', 'General Power Unit'],
    correctAnswer: 'Graphics Processing Unit',
    explanation: 'The GPU is a specialized electronic circuit designed to rapidly manipulate and alter memory to accelerate the creation of images.'
  },
  {
    id: '222',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Adware"?',
    options: ['Software that is free to use only', 'Software that automatically displays or downloads advertising material', 'A type of spreadsheet', 'A way to speed up the PC'],
    correctAnswer: 'Software that automatically displays or downloads advertising material',
    explanation: 'Adware is often bundled with free software.'
  },
  {
    id: '223',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is a "Modem"?',
    options: ['A device that prints documents', 'A device that converts digital data to analog for transmission over phone lines', 'A type of monitor', 'A way to store files'],
    correctAnswer: 'A device that converts digital data to analog for transmission over phone lines',
    explanation: 'Modems are used to connect computers to the internet over telephone or cable lines.'
  },
  {
    id: '224',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is a "Hyperlink"?',
    options: ['A very fast link', 'A link from a hypertext file to another location or file', 'A type of email', 'A social media platform'],
    correctAnswer: 'A link from a hypertext file to another location or file',
    explanation: 'Hyperlinks are the foundation of the World Wide Web.'
  },
  {
    id: '225',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is an "Array" in programming?',
    options: ['A type of error', 'A data structure consisting of a collection of elements, each identified by at least one array index or key', 'A sequence of characters', 'A hardware component'],
    correctAnswer: 'A data structure consisting of a collection of elements, each identified by at least one array index or key',
    explanation: 'Arrays are used to store multiple values in a single variable.'
  },
  {
    id: '226',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is "Word Wrap" in Word?',
    options: ['A way to wrap a gift', 'A feature that automatically moves text to the next line when it reaches the right margin', 'A type of font only', 'A printing setting'],
    correctAnswer: 'A feature that automatically moves text to the next line when it reaches the right margin',
    explanation: 'Word wrap ensures that text stays within the margins of the page.'
  },
  {
    id: '227',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Chart" in Excel?',
    options: ['A map', 'A visual representation of data', 'A type of formula', 'A printing setting'],
    correctAnswer: 'A visual representation of data',
    explanation: 'Charts help you visualize and analyze data in Excel.'
  },
  {
    id: '228',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is a "Theme" in PowerPoint?',
    options: ['The topic of the presentation', 'A predefined set of colors, fonts, and visual effects that you can apply to your slides', 'A type of animation', 'A tool for editing photos'],
    correctAnswer: 'A predefined set of colors, fonts, and visual effects that you can apply to your slides',
    explanation: 'Themes give your presentation a professional and consistent look.'
  },
  {
    id: '229',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Windows Update"?',
    options: ['A new version of Windows', 'A service that provides updates and patches for the Windows operating system', 'A way to lock the screen', 'A type of firewall'],
    correctAnswer: 'A service that provides updates and patches for the Windows operating system',
    explanation: 'Windows Update helps keep your system secure and up-to-date.'
  },
  {
    id: '230',
    type: 'multiple-choice',
    category: 'General',
    question: 'What does "BIOS" stand for?',
    options: ['Basic Input Output System', 'Binary Input Output System', 'Basic Internal Operating System', 'Binary Internal Operating System'],
    correctAnswer: 'Basic Input Output System',
    explanation: 'The BIOS is firmware used to perform hardware initialization during the booting process.'
  },
  {
    id: '231',
    type: 'multiple-choice',
    category: 'Software',
    question: 'What is "Utility Software"?',
    options: ['Software that is hard to use', 'Software designed to help analyze, configure, optimize or maintain a computer', 'A type of spreadsheet', 'A way to speed up the PC'],
    correctAnswer: 'Software designed to help analyze, configure, optimize or maintain a computer',
    explanation: 'Examples of utility software include antivirus programs, file managers, and disk defragmenters.'
  },
  {
    id: 'h-20',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'What is the main function of the Power Supply Unit (PSU)?',
    options: ['Store data', 'Convert AC to DC power', 'Cool the CPU', 'Process graphics'],
    correctAnswer: 'Convert AC to DC power',
    explanation: 'The PSU provides power to all components by converting wall outlet electricity.'
  },
  {
    id: 'h-21',
    type: 'multiple-choice',
    category: 'Hardware',
    question: 'Which component is responsible for rendering images on the screen?',
    options: ['CPU', 'RAM', 'GPU', 'Sound Card'],
    correctAnswer: 'GPU',
    explanation: 'The Graphics Processing Unit (GPU) handles all visual computations.'
  },
  {
    id: 'n-20',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What is the purpose of a DNS server?',
    options: ['Store files', 'Translate domain names to IP addresses', 'Block viruses', 'Speed up the internet'],
    correctAnswer: 'Translate domain names to IP addresses',
    explanation: 'DNS acts like a phonebook for the internet, mapping names to numbers.'
  },
  {
    id: 'n-21',
    type: 'multiple-choice',
    category: 'Networking',
    question: 'What does "Wi-Fi" stand for?',
    options: ['Wireless Fidelity', 'Wide Field', 'Wired Fiber', 'Wireless Fiber'],
    correctAnswer: 'Wireless Fidelity',
    explanation: 'Wi-Fi is a trademarked term for wireless local area networking.'
  },
  {
    id: 'i-20',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is a "URL"?',
    options: ['Uniform Resource Locator', 'Universal Radio Link', 'User Response List', 'Unified Registry Log'],
    correctAnswer: 'Uniform Resource Locator',
    explanation: 'A URL is the address used to access resources on the web.'
  },
  {
    id: 'i-21',
    type: 'multiple-choice',
    category: 'Internet',
    question: 'What is "Phishing"?',
    options: ['A type of game', 'A fraudulent attempt to obtain sensitive information', 'A way to speed up downloads', 'A network protocol'],
    correctAnswer: 'A fraudulent attempt to obtain sensitive information',
    explanation: 'Phishing often involves deceptive emails or websites.'
  },
  {
    id: 'p-20',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What is a "Variable" in programming?',
    options: ['A type of computer', 'A storage location for data', 'A mathematical constant', 'A printing command'],
    correctAnswer: 'A storage location for data',
    explanation: 'Variables hold values that can change during program execution.'
  },
  {
    id: 'p-21',
    type: 'multiple-choice',
    category: 'Programming',
    question: 'What does "IDE" stand for?',
    options: ['Integrated Development Environment', 'Internal Data Engine', 'Interactive Design Element', 'Integrated Digital Entry'],
    correctAnswer: 'Integrated Development Environment',
    explanation: 'An IDE provides tools like code editors and debuggers for developers.'
  },
  {
    id: 'mw-20',
    type: 'multiple-choice',
    category: 'Microsoft Word',
    question: 'What is the "Format Painter" used for?',
    options: ['Drawing pictures', 'Copying formatting from one place to another', 'Changing the page color', 'Printing documents'],
    correctAnswer: 'Copying formatting from one place to another',
    explanation: 'It allows you to quickly apply the same formatting to multiple pieces of text.'
  },
  {
    id: 'me-20',
    type: 'multiple-choice',
    category: 'Microsoft Excel',
    question: 'What is a "Pivot Table"?',
    options: ['A table that rotates', 'A tool to summarize and analyze large data sets', 'A type of chart', 'A way to lock cells'],
    correctAnswer: 'A tool to summarize and analyze large data sets',
    explanation: 'Pivot tables are powerful for data analysis and reporting.'
  },
  {
    id: 'mp-20',
    type: 'multiple-choice',
    category: 'Microsoft PowerPoint',
    question: 'What is "Slide Master" used for?',
    options: ['Playing the presentation', 'Setting the default layout and styles for all slides', 'Adding animations', 'Recording audio'],
    correctAnswer: 'Setting the default layout and styles for all slides',
    explanation: 'Changes made to the Slide Master apply to the entire presentation.'
  },
  {
    id: 'mub-20',
    type: 'multiple-choice',
    category: 'Microsoft Publisher',
    question: 'What is the primary purpose of Microsoft Publisher?',
    options: ['Data analysis', 'Desktop publishing and layout design', 'Email management', 'Video editing'],
    correctAnswer: 'Desktop publishing and layout design',
    explanation: 'Publisher is used for creating flyers, brochures, and newsletters.'
  },
  {
    id: 'win-20',
    type: 'multiple-choice',
    category: 'Windows OS',
    question: 'What is "Task Manager" used for?',
    options: ['Managing files', 'Monitoring system performance and ending processes', 'Setting the time', 'Browsing the web'],
    correctAnswer: 'Monitoring system performance and ending processes',
    explanation: 'Task Manager helps troubleshoot unresponsive applications and check resource usage.'
  }
];
