# Operating System — Hand Note

Source: `all-previous-year-answer/written-answers/operating-system.md` and `all-previous-year-answer/mcq-answers/operating-system.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Linux/Unix Commands & Shell Administration (10, 48)](#linuxunix-commands--shell-administration-10-48)
2. [CPU Scheduling Algorithms (11, 32)](#cpu-scheduling-algorithms-11-32)
3. [OS Concepts & System Software (16, 24)](#os-concepts--system-software-16-24)
4. [Deadlock & Resource Allocation (6, 25)](#deadlock--resource-allocation-6-25)
5. [Virtual Memory & Page Replacement (Thrashing) (10, 17)](#virtual-memory--page-replacement-thrashing-10-17)
6. [Process Management & Process States (11, 14)](#process-management--process-states-11-14)
7. [Memory Management & Paging (3, 17)](#memory-management--paging-3-17)
8. [Concurrency, Threads & Multithreading (0, 12)](#concurrency-threads--multithreading-0-12)
9. [File Systems & Disk Management (4, 7)](#file-systems--disk-management-4-7)
10. [Process Synchronization (Semaphores & Critical Section) (2, 4)](#process-synchronization-semaphores--critical-section-2-4)
11. [Windows & System Administration (0, 5)](#windows--system-administration-0-5)

# TOPIC which may come in future exam

1. [Disk Scheduling Algorithms](#disk-scheduling-algorithms-0-0)
2. [I/O Systems & Device Management (Buffering & Spooling)](#io-systems--device-management-buffering--spooling-0-0)
3. [Real-Time Operating Systems (RTOS)](#real-time-operating-systems-rtos-0-0)
4. [Distributed Operating Systems](#distributed-operating-systems-0-0)
5. [Mobile Operating Systems (Android & iOS)](#mobile-operating-systems-android--ios-0-0)
6. [System Calls & Interrupts](#system-calls--interrupts-0-0)
7. [Virtualization & Hypervisors](#virtualization--hypervisors-0-0)
8. [Containerization (Docker & Containers)](#containerization-docker--containers-0-0)
9. [OS Security & Access Control](#os-security--access-control-0-0)
10. [Shell Scripting & Automation](#shell-scripting--automation-0-0)

---

## Linux/Unix Commands & Shell Administration (10, 48)

Linux/Unix command questions are the single biggest slice of this bank's OS chapter, and the most practical: they ask you to *write* the exact command for a task, not just describe it.

### Basics you must know first
- **Linux** is a free, open-source, Unix-like operating system. Everything is controlled by typing **commands** in a **terminal**.
- General command shape: `command [options] [arguments]` → e.g. `ls -l /home` (command `ls`, option `-l`, argument `/home`).
- Options usually start with `-` (short, `-a`) or `--` (long, `--all`); several short options can be joined: `ls -la` = `ls -l -a`.
- Linux is **case-sensitive**: `File.txt` and `file.txt` are two different files.
- Special path symbols:
| Symbol | Meaning | Example |
|---|---|---|
| `/` | Root directory (top of the tree) | `cd /` |
| `~` | Your home directory (e.g. `/home/rahim`) | `cd ~` |
| `.` | Current directory | `./script.sh` |
| `..` | Parent directory | `cd ..` |
| `*` | Wildcard — any characters | `ls *.txt` |
| `\|` | Pipe — output of left command goes into right command | `ls \| wc -l` |
| `>` / `>>` | Redirect output to a file (overwrite / append) | `ls > list.txt` |

### Absolute vs relative path (EGCB question)
- **Absolute path** starts with `/` — it is measured from the root, so it works from anywhere: `cd /user/desk/home`.
- **Relative path** has no leading `/` — it is measured from where you are now: `cd usr/desk/home` goes into `usr` **inside the current directory**.
- `cd` alone (no argument) → goes to your **home directory**.
| Command | Meaning |
|---|---|
| `cd` | Go to home directory (`~`) |
| `cd usr/desk/home` | Relative: `./usr/desk/home` under the current directory |
| `cd /user/desk/home` | Absolute: start from root `/` |

### File and directory commands

```
ls           list files                    ls -la     list ALL (incl. hidden), long format
pwd          print working directory       cd <dir>   change directory
mkdir <dir>  make a new directory          rmdir      remove an EMPTY directory
cp <a> <b>   copy a file/folder            cp -r      copy a folder AND its contents
mv <a> <b>   move OR rename                rm <f>     remove (delete) a file
rm -r <dir>  remove a folder recursively   ln -s      create a symbolic link
```
More you will need (GfG cheat sheet):
```
touch f.txt          create an empty file (or update its timestamp)
cat > f.txt          create a file and type content; Ctrl+D to save
echo "hi" > f.txt    create a file containing "hi"
mkdir -p a/b/c       make nested folders in one go (parents too)
ls -a                show hidden files (names starting with a dot)
ls -lh               long listing with human-readable sizes (K, M, G)
rm -rf dir           force-remove a folder and everything inside (careful!)
find / -name f.txt   search for a file by name starting from /
locate f.txt         fast search using a prebuilt database
```
- **Hidden file** = a name that starts with `.` (e.g. `.bashrc`); plain `ls` does not show it, `ls -a` does.
- **Rename** a file = **move** it to a new name: `mv myFile DPDC2.txt` (there is no separate rename command in basic Linux).
- `rmdir` deletes only an **empty** folder; for a folder with files use `rm -r`.
- **Links**: `ln -s target linkname` makes a **symbolic (soft) link** — a shortcut; `ln target linkname` makes a **hard link** — another name for the same inode (not from GfG).

### Viewing and searching file content

```
cat <f>          print the whole file
head -n 10 <f>    first 10 lines            tail -n 10 <f>   last 10 lines
tail -f <f>       keep showing NEW lines as a log file grows (continuously updating)
grep "text" <f>   search for a pattern inside a file
wc <f>            word/line/character count -> wc -lw counts lines AND words
```
| `wc` option | Counts |
|---|---|
| `-l` | lines |
| `-w` | words |
| `-c` | bytes (characters for plain ASCII) |
| `-m` | characters |
| `grep` option | Meaning |
|---|---|
| `-i` | ignore case |
| `-n` | show line numbers |
| `-r` | search recursively in folders |
| `-v` | show lines that do **not** match |
| `-c` | count matching lines |
- `less f` / `more f` — view a long file page by page.
- `sed -n '10,15p' f` — print only lines 10 to 15 (not from GfG).
- `sort`, `uniq`, `cut`, `awk`, `tr` — text processing tools (GfG list).

### Permissions and ownership

```
chmod <mode> <f>    change permission -   chmod 755 file    (owner rwx, group/others r-x)
                                            chmod a+rx file   (add read+execute for ALL)
chown user:group <f>  change owner and group
```
```
Permission string:  -rwxr-xr--
                       ^ owner  ^ group  ^ others
                       r=read w=write x=execute
```
- The **three user categories** on a Linux file are **owner, group, and others** (everyone else).
- First character of `ls -l` output: `-` = regular file, `d` = directory, `l` = symbolic link.

#### Octal (number) mode — GfG
- **r = 4, w = 2, x = 1**; add them per category. rwx = 7, rw- = 6, r-x = 5, r-- = 4, --- = 0.
| Mode | Owner | Group | Others | Typical use (GfG) |
|---|---|---|---|---|
| 777 | rwx | rwx | rwx | Everyone can read, write, execute |
| 755 | rwx | r-x | r-x | Common: everyone runs, owner edits |
| 750 | rwx | r-x | --- | Team-only executable |
| 744 | rwx | r-- | r-- | Owner edits/runs; others read |
| 700 | rwx | --- | --- | Private (only owner) |
| 644 | rw- | r-- | r-- | Normal text file |
| 444 | r-- | r-- | r-- | Read-only for all |

#### Symbolic mode
- Who: `u` (user/owner), `g` (group), `o` (others), `a` (all). Action: `+` add, `-` remove, `=` set exactly.
- `chmod u+x s.sh` (owner may execute), `chmod go-rwx f` (remove all rights from group and others), `chmod a=r f` (everyone read-only).
- `-R` = **recursive**: apply to a folder and **everything inside it**.

#### Worked example 1 — permission questions from this bank
| Task | Command |
|---|---|
| Make all files and sub-directories in `progs` executable by all users | `chmod -R a+x progs` |
| Give everyone read, write, execute on `apscl.txt` | `chmod 777 apscl.txt` (or `chmod a+rwx apscl.txt`) |
| Revoke permission from everyone **except** the owner on `jdcl.txt` | `chmod go-rwx jdcl.txt` (or `chmod 700 jdcl.txt`) |
| Make folder `A` with read permission only | `mkdir A && chmod 444 A` (or `chmod a=r A`) |
| Change owner and group | `chown rahim:staff file` ; group only: `chgrp staff file` |
- Calculation check: `chmod 754 f` → 7 = rwx (owner), 5 = r-x (group), 4 = r-- (others) → `-rwxr-xr--`.

### Users, groups and passwords
```
useradd rahim        create a new user          passwd rahim   set/change his password
userdel rahim        delete a user              whoami         show current user name
groupadd team1       create a group             usermod -aG team1 rahim   add user to group
groups rahim         show groups of a user      su - / sudo cmd   act as root
```
- `adduser` is a friendlier interactive script on Debian/Ubuntu (not from GfG).
- **Groups** let several users share the same rights: USER150 and USER153 in one group, USER151 and USER152 in another → **two groups** were created.
- **Where passwords live** (GfG): `/etc/passwd` holds user info with an `x` in the password field; the real **hashed (encrypted) passwords are stored in `/etc/shadow`**, readable only by **root**. A `!` or `*` in that field means a **locked** account.
- `/etc/group` holds group definitions (not from GfG).

### Process, network and system info commands

```
ps            list running processes        top / htop   live CPU/memory/process view
kill <pid>    stop a process by its ID       df -h        disk usage, human-readable
free -h       show RAM and swap usage        du -sh <dir> size of a directory
ifconfig / ip addr   show the IP address     ping <host>  test network connectivity
traceroute <host>    show the path packets take to reach a site
netstat / ss   show active network connections
```
| Task | Command |
|---|---|
| Check whether a website/host is reachable | `ping www.titasgas.org.bd` (Ctrl+C to stop; `ping -c 4 host` sends 4 packets) |
| Show IP address | `ip addr` or `ifconfig` (Windows: `ipconfig`) |
| Path that data travels to a site | `traceroute www.bicic.gov.bd` (Windows: `tracert`) |
| Remote login securely | `ssh user@192.168.1.10` |
| Copy file to another machine | `scp f.txt user@host:/tmp` |
| Download a file | `wget URL` or `curl -O URL` |
| Disk space human readable | `df -h` |
| Page size of memory | `getconf PAGESIZE` (usually 4096 bytes) (not from GfG) |
| Kernel / OS info | `uname -a` |
| Kill by force | `kill -9 PID` |
- Windows NT question: to check whether IP information has been assigned, use **`ipconfig`** (`ipconfig /all` for full details).

### Printing (BPSC question)
- `lp file.txt` (System V) or `lpr file.txt` (BSD) sends a file to the printer; `lpq` shows the print queue; `lprm` removes a job (not from GfG).

### Command history
```bash
history                 # list recently used commands with numbers
history | grep ssh      # find previous commands that contained "ssh"
!45                     # run command number 45 again
```
- Ctrl+R also searches history interactively (GfG shortcut list).

### Scheduling and shell scripting

```
crontab -e     edit a user's scheduled ("cron") jobs, to run a command at fixed
               times/intervals
at             run a command ONCE at a specified future time
```
- A job that runs **periodically** at fixed times = a **cron job**; the daemon is **cron**, the table is **crontab**.
- Crontab line = **5 time fields + command** (GfG): `MIN HOUR DOM MON DOW CMD`.
| Field | Range |
|---|---|
| Minute | 0-59 |
| Hour | 0-23 |
| Day of month | 1-31 |
| Month | 1-12 |
| Day of week | 0-7 (0 and 7 = Sunday) |
```
30 08 10 06 * /home/u/backup.sh     # 10 June, 08:30
*/10 * * * *  /home/u/check.sh      # every 10 minutes
00 09-18 * * 1-5 /home/u/job.sh     # every hour 9 AM-6 PM, Monday-Friday
```
- `crontab -l` list jobs, `crontab -r` remove all jobs, `@daily`/`@reboot` shortcuts (GfG).
- `at 10:30 PM` → type the command → Ctrl+D: runs **once** (not from GfG). Use **`at`** when the question says "at a specified time (once)", **`cron`** when it says "periodically".

```bash
#!/bin/bash
# a simple loop script - adds a line to the top of every .txt file
for f in *.txt; do
    { echo "This is my file"; cat "$f"; } > temp && mv temp "$f"
done
```
- Line 1 `#!/bin/bash` (shebang) — run with bash. Line 3 loops over every `.txt` file. Line 4 prints the new line, then the old content, into `temp`, and then renames `temp` back over the original → old content now starts from line 2.
- Pattern script (MRA question type):
```bash
#!/bin/bash
for i in 1 2 3 4 5; do        # rows
    for ((j=1; j<=i; j++)); do # columns
        echo -n "* "
    done
    echo                       # new line
done
```
Output:
```
*
* *
* * *
* * * *
* * * * *
```

### Boot, run levels and system files
- After the kernel loads, **init** (process ID 1) starts. It reads **`/etc/inittab`** to find the **default run level** (GfG). Modern systemd systems use `systemctl get-default` instead.
| Run level | Meaning (GfG) |
|---|---|
| 0 | Halt (shutdown) |
| 1 | Single-user mode (maintenance) |
| 2 | Multi-user, no networking |
| 3 | Multi-user with networking (text mode) |
| 4 | User-definable |
| 5 | Multi-user with GUI (X11) |
| 6 | Reboot |
- Change run level: `init 3` or `telinit 3`.
- Login prompt / pre-login message is in **`/etc/issue`**; message after login is in **`/etc/motd`** (not from GfG).

### Inode and maximum file size (Sonali Bank MCQ)
- An **inode** stores a file's metadata — owner UID/GID, size, type, permissions, timestamps and **pointers to data blocks** — but **not the file name** (GfG).
- Typical inode: **12 direct** pointers + 1 **single indirect** + 1 **double indirect** + 1 **triple indirect** (GfG).
- Pointers per block = **block size ÷ pointer size** (GfG formula).
- **Max file size = (direct + P + P² + P³) × block size**, where P = pointers per block.

#### Worked example 2 — block 4 KB, pointer 4 bytes
- P = 4096 ÷ 4 = **1024** pointers per block.
- Direct: 12 × 4 KB = 48 KB.
- Single: 1024 × 4 KB = 4 MB.
- Double: 1024² × 4 KB = 4 GB.
- Triple: 1024³ × 4 KB = **4 TB**.
- Total ≈ 4 TB + 4 GB + 4 MB + 48 KB ≈ **4 TB** (with only 12 direct + single + double, GfG GATE answer = about **4 GB**).

### Combining commands with pipes — written-question solutions
| Question | Command |
|---|---|
| Characters and words in the first 10 lines of `wasacustomers.txt` | `head -n 10 wasacustomers.txt \| wc -mw` |
| Last 10 lines of a log that keeps updating | `tail -f /var/log/syslog` (or `tail -n 10 -f file`) |
| Total number of lines of all `.c` and `.h` files | `wc -l *.c *.h` (last line shows total) or `cat *.c *.h \| wc -l` |
| List home dir with details and human sizes, show only lines 10-15 | `cd ~ && ls -lh \| head -n 15 \| tail -n 6` |
| Show all files incl. hidden in home | `ls -a ~` (or `ls -la ~`) |
| Search a string in a file | `grep "error" app.log` |
| Search starting from a specific line (e.g. line 20) | `tail -n +20 f.txt \| grep "word"` |
| Make directory `PSC` | `mkdir PSC` |
| Copy a directory with all contents into `/home/admin` | `cp -r dir /home/admin` |
| Copy folder `A` into sibling folder `P` | `cp -r A/* P/` (or `cp -r A P/`) |
| Create folder inside a sub-directory | `mkdir -p parent/child/newfolder` |
| Create link `SGFL-Link` to `SGFL` in home | `ln -s ~/SGFL ~/SGFL-Link` |
| Create file `apscl.txt`; read first 7 lines; delete | `touch apscl.txt` ; `head -n 7 apscl.txt` ; `rm apscl.txt` |
| Create files (ways) | `touch f`, `cat > f`, `echo "x" > f`, `vi f` / `nano f` |
| Rename `myFile` to `DPDC2.txt` | `mv myFile DPDC2.txt` |
| Remove folder | `rm -r foldername` (empty: `rmdir foldername`) |
| Move a file | `mv a.txt /tmp/` |

### What bash and the kernel each are

```
Kernel  : the CORE of the OS - talks directly to the hardware, manages
          processes/memory/devices
Shell   : the PROGRAM that reads what you type and asks the kernel to do it
          (bash is the most common Linux shell)
```
- The **shell is a user-facing interpreter on top of the kernel** — it is *not* the kernel itself, and a system can have several different shells (bash, zsh, sh) all talking to the same one kernel.
- **bash** = **Bourne Again SHell**, the GNU replacement for the original Bourne shell (`sh`); default shell on most Linux distributions (not from GfG).

![Linux architecture drawn as concentric circles: Hardware at the centre, surrounded by the Kernel, then the Shell, then Applications on the outside, with Utilities around the whole](images/linux-architecture.webp)

*The rings show **who may touch what**. **Hardware** is at the centre and only the **kernel** is allowed to reach it — the kernel manages processes, memory, devices and files, and runs in **kernel mode** with full privileges. The **shell** is the layer between you and the kernel: it reads your typed command, finds the program, and asks the kernel to run it through **system calls**. **Applications** sit outside that, in **user mode**, and can never touch hardware directly. So typing `ls` is really **shell -> system call -> kernel -> device driver -> disk**, and back out. Common shells to name: **bash** (the usual default), **sh**, **zsh**, **csh**, **ksh**. (Diagram: GeeksforGeeks, "Architecture of Linux Operating System".)*
The shell is the middleman: it turns what you type into the low-level requests the kernel actually understands.

### Common exam traps & quick MCQ facts
- Periodic scheduled job = **cron job**; one-time job = **`at`**.
- Hashed passwords → **`/etc/shadow`**; user list → **`/etc/passwd`**.
- `rm` removes files; `rmdir` only empty folders; `rm -r` folders with content.
- `mv` both **moves** and **renames**.
- `ls -a` shows hidden files; `ls -l` long format; `ls -lh` human sizes.
- `chmod 777` = rwx for all; r=4, w=2, x=1.
- `-R` (capital) = recursive for chmod/chown; `-r` for cp/rm.
- `tail -f` follows a growing file.
- `traceroute` (Linux) = `tracert` (Windows); `ifconfig`/`ip addr` (Linux) = `ipconfig` (Windows).
- Three permission classes: **owner (user), group, others**.
- init reads **`/etc/inittab`** for the default run level; run level 6 = reboot, 0 = halt.
- Pointers per block = block size / pointer size.
- **bash = Bourne Again SHell**; the kernel is not the shell.
- A wrong-syntax MCQ usually hides a missing argument or wrong option order, e.g. `cp file` (no destination) or `chmod file 755` (mode must come first).

### How to answer the previous questions
- **"Write a Linux command for X"** (most written questions) → find X in the solution tables above (file, permission, network, pipes); always write the full command with the real file name from the question.
- **Permission questions** (progs, jdcl.txt, apscl.txt, folder A, "ownership and group") → worked example 1 + octal table; mention owner/group/others.
- **Cron / scheduled job / at** → scheduling section: periodic = cron (`crontab -e`, 5 fields), once = `at`.
- **Passwords stored / login prompt file / init default run level** → `/etc/shadow`, `/etc/issue`, `/etc/inittab`.
- **Max file size with block size and pointer size** → worked example 2 (P = block/pointer, sum of direct + P + P² + P³).
- **Groups question (USER150…)** → two **groups** created.
- **cd difference** → absolute vs relative table.
- **history + grep** → `history | grep word`.
- **Shell script (add line at top, pattern)** → the two scripts with line-by-line notes.
- **ls, grep, ssh with example / define bash** → command tables + bash definition.
- **Print command** → `lp` / `lpr`; **IP/connectivity** → `ip addr`, `ping`; **Windows NT IP** → `ipconfig`.
- **User creation** → `useradd name` then `passwd name`.

*Source (GfG): Linux Commands Cheat Sheet: Beginner to Advanced, Basic Linux Commands, chmod command in Linux, Crontab in Linux with Examples, Inode in Operating System, Understanding the /etc/passwd File, Run Levels in Linux — https://www.geeksforgeeks.org/linux-unix/linux-commands-cheat-sheet/, https://www.geeksforgeeks.org/linux-unix/basic-linux-commands/, https://www.geeksforgeeks.org/linux-unix/chmod-command-linux/, https://www.geeksforgeeks.org/linux-unix/crontab-in-linux-with-examples/, https://www.geeksforgeeks.org/operating-systems/inode-in-operating-system/, https://www.geeksforgeeks.org/linux-unix/understanding-the-etc-passwd-file/, https://www.geeksforgeeks.org/run-levels-linux/ (last two summarised from search results)*

**Previous MCQ questions:**
- **A job which is schedule to run periodically at fixed times or intervals is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 99 (ET: N/A)]*
- **User passwords in Linux are stored as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **Which of the following Linux command has incorrect syntax?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **What is the maximum size of a file allowed in Linux with the following data Block Size = 4KB, inode data pointer size = 4 byte?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **Which UNIX/Linux command is used to make all files and sub-directories in the directory "progs" executable by all users?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **USER150, USER153 can do certain tasks and USER151, USER152 can also do certain tasks as depicted in the picture. For this reason, two ________ have been created.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*
- **In UNIX, the login prompt can be changed by changing the content of the file-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Which of the following UNIX commands allows scheduling a program to be executed at specifies time?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **What command is used to remove files UNIX?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **You need to determine whether IP information has been assigned to your Windows NT. Which utility should you use?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*

**Previous Written questions:**
- **Write Linux command:** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
- **Write a Linux command to count the total number of characters and words from the first 10 lines of a file named "wasacustomers.txt".** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1437 (ET: BUET)]*
- **Linux command:** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)], [GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)], [PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1046 (ET: BUET)]*
- **Write Linux command:** *[BCIC Assistant Programmer 14.02.2025 compact it 1324 (ET: BUET)]*
- **ফাইল Rename করার Linux কমান্ড কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Which file is need by init to get the default run level?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Show last 10 lines of log file which is continuously updating in Linux command?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 417 (ET: BUET)]*
- **Linux Command in ownership and group permission.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 567 (ET: N/A)]*
- **UNIX command with example: File move, Change Directory and search from a specific line.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 500 (ET: IBA)]*
- **Write appropriate linux command:**
- **Write Linux command to find out the following question:** *[BTCL Assistant Manager (Technical) 2023 compact it 592 (ET: BUET)]*
- **Write down the names of the three users who can access a file on directory on Linux.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 447 (ET: BUET)]*
- **You need to find the total number of linux of the .c and .h file in the current directory formulas the linux commands to display this......... (Approximate)** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*
- **Find the possible path to know how data on the internet treavels from your mechine to the site www.bicic.gov.bd. Write down the necessary command to accomplish this.** *[BICIC Assistant Programmer 2022 compact it 633 (ET: BUET)]*
- **You want to run some specific commands at some price schedules time. Which command will have to be used for this.** *[BICIC Assistant Programmer 2022 compact it 633 (ET: BUET)]*
- **Linux Command লিখ:** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **UNIX command (directory listing with hidden files).** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*
- **Difference between below 3 linux command: cd, cd usr/desk/home, cd/user/desk/home** *[EGCB Assistant Engineer (CSE) 2022 compact it 717 (ET: BUET)]*
- **Linux Command: Write down the linux command: All hidden flies, remove a file, permission of a file, search for a string.** *[Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)], [MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*
- **(b) Write Linux commands to: (i) Make a directory named PSC (ii) Copy a directory with all its Contents into a directory name/home/admin.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*
- **In Linux, History is a very useful command to show you all of the last commands that have been recently used. Grep is a Linux command-line tool used to search for a string of characters in a specified file. Write grep and history command to find previous commands in Linux.** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*
- **Write down a shell script program that would add the line “This is my file” at the top of each file having the extention ‘txt’ in the current directory. Note that all the other contents of the .txt file(s) would remain unchanged and start from the second line.** *[BPDB Assistant Engineer (CSE) 2021 compact it 818 (ET: BUET)]*
- **Write the following UNIX command with example: (a) ls (b) grep (c) ssh** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820 (ET: BUET)]*
- **(a) Check if the website of ‘TGTDCL’. (b) How to create folder in sub-directory?** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **Write a Linux command to revoke permission from no user but owner from a file “jdcl.txt”.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*
- **Linux এর ক্ষেত্রে User Creation এর কমান্ড লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Write Linux command for following question: a) Create a file apscl.txt in current location. b) Given permission to all read write and execute to the file apscl.txt c) Read first 7 lines from apscl.txt file d) Delete the file apscl.txt** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867-868 (ET: BUET)]*
- **How do you define bash?** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*
- **Linux Command: Write a code for listing home directory files with all details and human readable size got to Home directory, list directory files with 10-15 are display only 10^{\text{th}} to 15^{\text{th}} lines of words of them. Write the instructions in a way that they execute together and shows the result.** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 878 (ET: BUET)]*
- **(i) Linux command for showing all files including the hidden files inside the home directory.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **(ii) Linux command for showing page size, disk space in a human-readable format.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **A home directory called SGFL exists on your computer. Write a Linux command to create a link called “SGFL-Link” in the home directory.** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **Write Shell command which make a folder name ‘A’ with read permission access only.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **Write Shell command which copy folder ‘A’ all information into folder ‘P’. Folder ‘A’ and folder ‘P’s parent folder is same.** *[Janata Bank Assistant System Administrator 2021 compact it 938-939 (ET: N/A)]*
- **৩. লিনাক্স এর প্রিন্ট কমান্ডটি লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **৬. ফোল্ডার রিমুভ করার জন্য নিচেরর কোনটি লিনাক্স কমান্ড হিসেবে ব্যবহৃত হয়?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **৭. ফাইল কপি করার জন্য লিনাক্স কমান্ড কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **ফাইল কপি করার লিনাক্স/ইউনিক্স কমান্ড কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **২. নেটওয়ার্ক কানেক্টিভিটি টেস্ট করার জন্য লিনাক্স কমান্ড লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*
- **৩. IP Address বের করার জন্য লিনাক্স কমান্ড লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*
- **Write down Linux command: i. Display current directory folder and file. ii. Create a folder name “DPDC”. iii. Remove a file like as “DPDC2”. iv. A file name is “myFile”; Rename the file name to “DPDC2.txt”. v. Give permission to a file so that anyone can read, write and executive that file.** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*
- **A bash shell script using for loop to give output of given pattern:** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035 (ET: BUET)]*
- **Answer the following linux command:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **Write Linux command: (i) File permission (ii) Remove file or folder (iii) Show IP address** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **Linux এ file তৈরির জন্য কি কি Command ব্যবহৃত হয়? পূর্ণ Command লিখ।** *[NPCBL Junior Technical Engineer 2019 compact it 1149 (ET: BUET)]*
- **A question on Linux file permission commands:** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214 (ET: N/A)]*
- **Linux Command:** *[BTCL Assistant Manager (Technical) 2017 compact it 1255-1256 (ET: N/A)]*
- **Answer the following Linux Command.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5\*8=40 [bitbox it book 386]]*

## CPU Scheduling Algorithms (11, 32)

**CPU scheduling** is how the OS decides which process in the **ready queue** gets the CPU next. The goal is to keep the CPU as busy as possible while being fair and responsive.

### Why CPU scheduling is needed
- A CPU core can run **only one process at a time**, but many processes are ready (GfG).
- In **multiprogramming**, when a running process waits for I/O, the CPU would sit idle — the scheduler gives the CPU to another ready process instead.
- **Analogy:** one doctor, many patients in the waiting room. The receptionist (scheduler) decides who goes in next — first come, shortest check-up first, emergency first, or 10 minutes each in turn.
- Reasons / advantages (NTRCA, BARI questions): high **CPU utilization**, more **throughput**, shorter **waiting/response time**, **fairness** among users, support for **multitasking/time-sharing**, priority to urgent work.

### Key timing terms

```
Arrival time (AT)     : when the process enters the ready queue
Burst time (BT)        : how long the process actually needs the CPU
Completion time (CT)    : when the process finishes
Turnaround time (TAT)   = Completion time - Arrival time
Waiting time (WT)        = Turnaround time - Burst time
Response time            = time of FIRST response - Arrival time
```
- **Turnaround time** = interval from **submission/arrival to completion** (MCQ favourite).
- **Burst time** = time during which a job is actually **processed by the CPU** (also called execution/service time).
- If a process does I/O too: WT = TAT − BT − I/O time.

### Scheduling criteria (GfG)
| Criterion | Meaning | Want it |
|---|---|---|
| **CPU utilization** | % of time CPU is busy (real systems 40-90%) | Maximum |
| **Throughput** | Processes finished per unit time | Maximum |
| **Turnaround time** | Arrival → completion | Minimum |
| **Waiting time** | Time spent in the ready queue | Minimum |
| **Response time** | Arrival → first response (key for interactive systems) | Minimum |

### Types of OS schedulers (Sonali & Janata / Bangladesh Bank question)
| Scheduler | Other name | Job | Speed | Effect on multiprogramming |
|---|---|---|---|---|
| **Long-term** | Job scheduler | Moves jobs from the **job queue (disk) to the ready queue (memory)**; chooses a good mix of I/O-bound and CPU-bound jobs | Slowest | **Controls** the degree |
| **Short-term** | CPU scheduler | Picks the next process from the **ready queue** for the CPU, very often (milliseconds) | Fastest | Little control |
| **Medium-term** | Swapper | **Swaps** processes out to disk and back in to free memory | Medium | **Reduces** the degree |
- **Dispatcher** — gives the CPU to the process chosen by the short-term scheduler: does the **context switch**, switches to user mode, jumps to the right instruction. Time taken = **dispatch latency** (GfG).
- Long-term scheduler is almost absent in time-sharing systems like Windows/Unix (GfG).
- The ready queue is usually stored as a **linked list** of PCBs (header points to first and last PCB) (not from GfG).

![Process scheduling queues diagram: new processes enter the job queue, the long-term scheduler admits them to the ready queue, the short-term scheduler dispatches from the ready queue to the CPU, and processes that request I/O move to device queues before returning to the ready queue](images/scheduling-queues.webp)

*Three schedulers, each at a different point and running at a different speed. The **long-term (job) scheduler** decides **which jobs enter the system at all**, so it controls the **degree of multiprogramming**; it runs rarely (seconds or minutes) and many modern time-sharing systems do not have one. The **short-term (CPU) scheduler** picks which ready process gets the CPU next; it runs **every few milliseconds**, so it must be fast. The **medium-term scheduler** does **swapping** — it removes a blocked or low-priority process from memory to disk and brings it back later, reducing the degree of multiprogramming temporarily. One distinction that gets asked: **the scheduler decides *who* runs next, the dispatcher is what actually hands over the CPU** (context switch, switch to user mode, jump to the right instruction), and the time that handover takes is the **dispatch latency**. (Diagram: GeeksforGeeks, "Process Schedulers in Operating System".)*

### Preemptive vs non-preemptive (GfG)
| Aspect | Preemptive | Non-preemptive |
|---|---|---|
| CPU held | For a limited time; can be taken away | Until the process **finishes or blocks** for I/O |
| Interruption | Yes | No |
| Context-switch overhead | Higher | Lower |
| Average response time | Lower (better) | Higher |
| Implementation | More complex | Easy |
| Examples | **Round Robin, SRTF, preemptive Priority** | **FCFS, SJF, non-preemptive Priority** |
- **SJF is a non-preemptive** algorithm (its preemptive form is SRTF); **Round Robin is preemptive** (BARI questions).

### The main algorithms

```
FCFS (First Come First Served)
    Non-preemptive. Runs processes strictly in arrival order.
    Simple, but a long process at the front makes everyone else wait
    (the "convoy effect").

SJF (Shortest Job First)
    Runs the SHORTEST burst-time process next. Gives the lowest possible
    average waiting time -- but needs to know burst times in ADVANCE,
    which is rarely possible in practice, and can STARVE long processes.
    Preemptive version = Shortest Remaining Time First (SRTF).

Priority Scheduling
    Runs the HIGHEST-priority process next. Can be preemptive or
    non-preemptive. Risk: STARVATION of low-priority processes -- fixed
    by AGING (slowly raising a waiting process's priority over time).

Round Robin (RR)
    Each process gets a fixed TIME QUANTUM, then is moved to the back of
    the queue if not finished. Always preemptive. Fair, and gives good
    RESPONSE TIME for interactive/multi-user systems, but a very small
    quantum wastes time on context switching, and a very large quantum
    behaves just like FCFS.
```
More algorithms (GfG list):
- **SRTF** — preemptive SJF: whenever a new process arrives, run whichever has the **shortest remaining** time.
- **HRRN (Highest Response Ratio Next)** — non-preemptive; pick max **Response Ratio = (W + S) / S** (W = waiting time so far, S = service/burst time). Favours short jobs but also ages long ones → **no starvation** (formula not from GfG).
- **Multilevel Queue (MLQ)** — separate queues (system, interactive, batch), each with its own algorithm; processes never move between queues.
- **Multilevel Feedback Queue (MLFQ)** — processes **move between** queues based on behaviour (CPU-hungry ones go down, waiting ones go up) — the most flexible and complex.

### Algorithm comparison (GfG matrix, simplified)
| Algorithm | Preemptive? | Avg waiting time | Starvation? | Best for / weakness |
|---|---|---|---|---|
| FCFS | No | Large | No | Simple; **convoy effect** |
| SJF | No | **Minimum** (optimal) | Yes | Needs future burst time — practically **impossible to implement exactly** |
| SRTF | Yes | Very small | Yes | Favours short jobs |
| Priority | Either | Small | Yes | Urgent tasks first; fix with **aging** |
| Round Robin | Yes | Larger than SJF | **No** | Time-sharing, best response time |
| MLQ | Usually no | Small | Yes | Different classes of jobs |
| MLFQ | Yes | Often smallest | No (with aging) | General purpose, most complex |
- **Starvation-free** algorithms: **FCFS, Round Robin**, HRRN, MLFQ with aging.
- **Which has the best performance?** For minimum average waiting time **SJF/SRTF** is optimal in theory; for interactive systems **Round Robin**/MLFQ gives the best response time.

### Drawing a Gantt chart, step by step

```
1. List each process with arrival + burst time
2. Pick the scheduling rule (FCFS/SJF/RR/Priority) and decide the ORDER
3. Draw a timeline bar for each process in that order (a Gantt chart)
4. Read off each process's Completion Time from the chart
5. TAT = CT - AT,  WT = TAT - BT for every process
6. Average = sum / number of processes
```

### Worked example 1 (FCFS vs SJF, all arrive at 0)

```
Process  AT  BT
P1       0   15
P2       0   2
P3       0   4
P4       0   2
P5       0   8

FCFS (order P1,P2,P3,P4,P5): average waiting time = 15.2 ms
SJF  (order P2,P4,P3,P5,P1): average waiting time = 6 ms
```
- FCFS waits: P1 0, P2 15, P3 17, P4 21, P5 23 → 76 ÷ 5 = **15.2 ms**.
- SJF waits: P2 0, P4 2, P3 4, P5 8, P1 16 → 30 ÷ 5 = **6 ms**.
SJF gives a lower average waiting time here because the short jobs (P2, P4) no longer wait behind the long job P1.

### Worked example 2 — five jobs A-E (Combined Bank 2025, classic Tanenbaum)
Run times A=10, B=6, C=2, D=4, E=8 minutes; priorities 3, 5, 2, 1, 4 (5 = highest); all arrive at 0. Since AT = 0, TAT = CT.
- **(c) FCFS** (A, B, C, D, E): CT = 10, 16, 18, 22, 30 → sum 96 → mean TAT = **19.2 min**.
- **(d) SJF** (C, D, B, E, A): CT = 2, 6, 12, 20, 30 → sum 70 → mean TAT = **14 min**.
- **(b) Priority** (B5, E4, A3, C2, D1): CT = B 6, E 14, A 24, C 26, D 30 → sum 100 → mean TAT = **20 min**.
- **(a) Round Robin, q = 2** (queue order A, B, C, D, E):
```
| A | B | C | D | E | A | B | D | E | A | B | E | A | E | A |
0   2   4   6   8   10  12  14  16  18  20  22  24  26  28  30
```
  - C finishes at 6, D at 16, B at 22, E at 28, A at 30 → sum 6 + 16 + 22 + 28 + 30 = 102 → mean TAT = **20.4 min**. (Tanenbaum's textbook answer of 20 min assumes ideal processor sharing.)

### Worked example 3 — SJF vs SRTF with different arrival times
| Process | AT | BT |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 9 |
| P4 | 3 | 5 |
- **Non-preemptive SJF**: only P1 present at 0 → P1 runs 0-8; then shortest among P2(4), P4(5), P3(9):
```
| P1 | P2 | P4 | P3 |
0    8    12   17   26
```
  WT: P1 0, P2 8−1 = 7, P4 12−3 = 9, P3 17−2 = 15 → 31 ÷ 4 = **7.75 ms**.
- **Preemptive SJF (SRTF)**: at t = 1, P2 (4) < P1's remaining 7 → preempt.
```
| P1 | P2 | P4 | P1 | P3 |
0    1    5    10   17   26
```
  CT: P1 17, P2 5, P3 26, P4 10. TAT: 17, 4, 24, 7 (avg 13). WT: 9, 0, 15, 2 → 26 ÷ 4 = **6.5 ms** (lower than non-preemptive).

### Worked example 4 — preemptive vs non-preemptive priority (lower number = higher priority)
| Process | AT | BT | Priority |
|---|---|---|---|
| P1 | 0 | 10 | 3 |
| P2 | 1 | 1 | 1 |
| P3 | 2 | 2 | 4 |
| P4 | 3 | 1 | 5 |
| P5 | 4 | 5 | 2 |
- **Preemptive priority**: P2 (pr 1) preempts P1 at 1; P5 (pr 2) preempts P1 at 4.
```
| P1 | P2 | P1 | P5 | P1 | P3 | P4 |
0    1    2    4    9    16   18   19
```
  CT: P1 16, P2 2, P3 18, P4 19, P5 9. TAT = CT − AT: 16, 1, 16, 16, 5. WT = TAT − BT: 6, 0, 14, 15, 0 → 35 ÷ 5 = **7 ms**.
- **Non-preemptive priority**: P1 runs 0-10; then P2, P5, P3, P4.
```
| P1 | P2 | P5 | P3 | P4 |
0    10   11   16   18   19
```
  WT: P1 0, P2 9, P5 7, P3 14, P4 15 → 45 ÷ 5 = **9 ms**.
- Always state the convention (is 1 the highest or lowest priority?) before solving.

### Worked example 5 — Round Robin with arrival times, q = 2 (Cadet College question style)
| Process | AT | BT |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
- Rule used: a newly arrived process joins the ready queue **before** the process whose quantum just ended.
```
| P1 | P2 | P3 | P1 | P2 | P1 |
0    2    4    5    7    8    9
```
| Process | CT | TAT = CT − AT | WT = TAT − BT | Response = first run − AT |
|---|---|---|---|---|
| P1 | 9 | 9 | 4 | 0 |
| P2 | 8 | 7 | 4 | 1 |
| P3 | 5 | 3 | 2 | 2 |
- Average TAT = 19 ÷ 3 = **6.33**, average WT = 10 ÷ 3 = **3.33**, average response = 1.
- If the quantum is **larger than every burst** (e.g. quantum = 20 with short tasks), RR behaves **exactly like FCFS**.

### Summary table
| Algorithm | Preemptive? | Best for | Main weakness |
|---|---|---|---|
| FCFS | No | Simplicity | Convoy effect |
| SJF/SRTF | Can be either | Lowest avg. waiting time | Needs future burst time; starvation |
| Priority | Can be either | Urgent tasks first | Starvation (fixed by aging) |
| Round Robin | Always | Interactive/time-sharing systems | Quantum size is a trade-off |

![CPU scheduling algorithms split into preemptive — priority scheduling, shortest remaining job first, longest remaining job first and round robin — and non-preemptive — first come first serve, shortest job first, longest job first and highest response ratio next](images/cpu-scheduling-gfg.png)

***The first split is preemptive vs non-preemptive**, and it decides everything else. **Non-preemptive:** once a process has the CPU it **keeps it until it finishes or blocks** — simple, but one long job makes everyone wait (the **convoy effect**). **Preemptive:** the OS can **take the CPU away** mid-execution, on a timer or when a higher-priority process arrives — responsive, but every switch costs a **context switch**.

| Algorithm | Type | Note |
|---|---|---|
| **FCFS** | non-preemptive | simplest; **convoy effect**; poor average waiting time |
| **SJF** | non-preemptive | **provably optimal average waiting time**, but the burst length must be *known* |
| **SRTF** | **preemptive** | the preemptive form of SJF |
| **Priority** | either | risks **starvation**, cured by **ageing** |
| **Round Robin** | **preemptive** | each gets a **time quantum** — fair, and the standard for **time-sharing** |
| **HRRN** | non-preemptive | ratio **(W+B)/B** prevents starvation |

**The quantum is the exam point for Round Robin: too large and it degenerates into FCFS; too small and context-switch overhead dominates.** The metrics to compute are **turnaround = completion − arrival**, **waiting = turnaround − burst**, and **response = first CPU − arrival**. (Diagram: GeeksforGeeks, "CPU Scheduling in Operating Systems".)*
Every scheduling algorithm is really just a different rule for picking the *next* process out of the same ready queue.

### Side MCQs listed under this topic
- **Disadvantage of multithreading** — harder to program and **debug**, needs **synchronization** (race conditions, deadlock), and one faulty thread can crash the whole process (not from GfG).
- **Large logical address space → best paging** = **multilevel (hierarchical) paging** or an **inverted/hashed page table** — a single flat page table would be too big (not from GfG).
- **Mounting a file system** = attaching a file system (disk, partition, USB) to a directory (**mount point**) in the existing directory tree so its files become accessible, e.g. `mount /dev/sdb1 /mnt/usb` (not from GfG).

### Common exam traps & quick MCQ facts
- TAT = CT − AT; WT = TAT − BT; Response = first CPU time − AT.
- Submission-to-completion interval = **turnaround time**.
- **FCFS, SJF** = non-preemptive; **RR, SRTF** = preemptive; Priority = either.
- **SJF** gives the **minimum average waiting time** but is "highly improbable to implement" (burst time unknown).
- Starvation possible in **SJF, SRTF, Priority**; cure = **aging**.
- **Convoy effect** belongs to **FCFS**.
- RR with a **very large quantum = FCFS**; very small quantum → too many **context switches**.
- RR is best for **time-sharing/interactive** systems.
- Long-term = job scheduler; short-term = CPU scheduler (fastest); medium-term = swapping.
- **Dispatcher** performs the context switch; its delay = **dispatch latency**.
- HRRN ratio = (W + S) / S.
- Ready queue is commonly implemented as a **linked list** (FIFO queue).

### How to answer the previous questions
- **Numerical (find AWT/ATAT with FCFS, SJF, SRTF, Priority, RR)** — the majority of written questions: copy the table, draw a Gantt chart, then make a CT/TAT/WT table and average it. Follow worked examples 1 (all AT = 0), 2 (A-E jobs), 3 (SJF vs SRTF with arrivals), 4 (preemptive vs non-preemptive priority), 5 (RR with response time). Show every step — marks are for the chart and the table.
- **"Define CPU scheduling / why needed / advantages"** → first two sections + criteria table.
- **"List and define types of OS scheduling"** → long/short/medium-term table + dispatcher.
- **"Explain FCFS, SJF, RR, Priority" / "best performing method"** → algorithm block + comparison table + "SJF optimal for waiting, RR for response".
- **"SJF is a ___ / RR is a ___"** → non-preemptive / preemptive.
- **"Starvation in SJF; starvation-free algorithm"** → SJF starves long jobs; RR/FCFS are starvation-free; aging fixes priority starvation.
- **MCQs** (turnaround, burst time, improbable algorithm, queue stored as linked list, long-term scheduling) → quick facts list.

*Source (GfG): CPU Scheduling in Operating Systems, CPU Scheduling Criteria, Process Schedulers in Operating System, Preemptive and Non-Preemptive Scheduling — https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-criteria/, https://www.geeksforgeeks.org/operating-systems/process-schedulers-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/preemptive-and-non-preemptive-scheduling/*

**Previous MCQ questions:**
- **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 compact it 37 (ET: N/A)]*
- **Time during which a job is processed by the Computer is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **Which of the following Process scheduling algorithm is highly improbable to be implemented?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **The time needs from the process arrival to the completion of that process is called** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which of the following process scheduling algorithm may lead to starvation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **The scheduling queue is generally stored as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **What is long term scheduling?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **When there is a large logical address space, the best way of paging would be ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **What is the mounting of file system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **The interval from the time of submission of a process to the time of completion is termed is ________.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*

**Previous Written questions:**
- **A CPU scheduling algorithm must choose a process from the ready queue to execute.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Five jobs A, B, C, D, and E arrive at a compute center at approximately the same time. Their estimated running times are 10, 6, 2, 4, and 8 minutes, respectively. Their (externally defined) priorities are 3, 5, 2, 1, and 4, respectively, with 5 being the highest priority. For each of the following scheduling algorithms, determine the mean process turnaround time. (Ignore process switching overhead.) (a) Round-robin (quantum = 2 minutes), (b) Priority scheduling, (c) First-come, first-served (run in order 10, 6, 2, 4, 8), (d) Shortest job first.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1421 (ET: E-Zone)]*
- **Process CPU burst and Priority given. Calculate Average Waiting time using (i) Preemptive Priority (ii) Non Preemptive priority.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Calculate Average Waiting time using (i) FCFS (ii) SJF and (iii) RR (Quantum = 2) for the following:** *[BCC Assistant Programmer 18.10.2025 compact it 1443 (ET: BCC)]*
- **(a) Consider the following set of process with the length of CPU burst given in milliseconds-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*
- **a) Define CPU Scheduling. Draw Gantt charts and find average waiting time for: i) FCFS, ii) SJF (Non-preemptive), iii) Preemptive Priority.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*
- **Process burst time and priority given. Draw Gantt chart and find average waiting time for preemptive priority scheduling.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **Shortest job scheduling (SJF) is a __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Round-robin scheduling (RR) is a __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **(a) FCFS and SJF Scheduling. (b) Find AWT and ATAT.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*
- **Advantages of CPU Scheduling Algorithm.** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*
- **What type of RR Scheduling Algorithm: Preemtive/ Non-Preemtive?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **(গ) নিচের সারণীটি দেখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Consider the following six processes each having its own unique processing time and arrival time.**
- **Find average turnaround time and average waiting time using round robin and FCFS algorithm?**
- **Starvation in SJF, Starvation free scheduling algorithm name. (Question not clear)** *[RPGCL Assistant Manager (ICT) 2022 compact it 654 (ET: BUET)]*
- **Consider the processes P1, P2, P3, P4 given in the below table, arrives for execution in the same order, with Arrival Time 0, and given Burst Time, let's find the average waiting time using the FCFS scheduling algorithm.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*
- **Job arrival time and execution time of Operating system tasks table is given, find out- (i) Average waiting time for FCFS (ii) Preemptive SJF (iii) Round Robin (Quantum time: 3) scheduling algorithm** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925 (ET: CTI)]*
- **Calculate The Average Waiting Time of SJF scheduling algorithm.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*
- **(a) Define FCFS, SJF and RR algorithm (Quantum=20).** *[National University Assistant Programmer 2020 compact it 977-978 (ET: DU)]*
- **(b) Turnaround time of FCFS and SJF** *[National University Assistant Programmer 2020 compact it 978 (ET: DU)]*
- **Operating system (OS) scheduling is the key concept of multiprogramming. List and briefly define the major types of OS scheduling.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985-986 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **(c) Explain the following Scheduling algorithm: (i) Round Robin (ii) FCFS (iii) Priority scheduling** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*
- **Calculate the average waiting time and total turn around time in: (i) Non Preemptive SJF (ii) Preemptive SJF** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*
- **What is turnaround time of a process? Difference between FAT32 and NTFS?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1279 (ET: N/A)]*
- **Write various types of CPU scheduling. Describes a CPU scheduling method which has best performance.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 320]]*
- **A system has three processes with the following arrival times and CPU burst times:** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **(a) নিচের গুলোর Distributed-GPT control and computing এর কার্যকারিতা লিখুন: (b) Clock cycle কী? একটি প্রসেসরের clock speed 3.5 GHz বলতে কী বোঝায়? (c) নিচের সারণীটি দেখুুন:** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Consider the set of 3 processes whose arrival time and burst time are given below- If the CPU scheduling policy is round robin with time quantum=2, finds out the completion time, turnaround time, waiting time, and response time** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1447 (ET: N/A)]*
- **There are 3 tasks P1, P2, and P3. Apply the round-robin scheduling algorithm with quantum size-20 to schedule the tasks in a single core machine. Calculate the turnaround time for each task.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*
- **Calculate the average waiting time.** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*
- **(খ) CPU Scheduling কী? যে যে কারণে CPU Scheduling করতে হয় সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

## OS Concepts & System Software (16, 24)

### What is an Operating System?

An **Operating System (OS)** is the software that manages a computer's hardware and software resources and acts as the middleman between the user/applications and the hardware.

- Real-life analogy: the OS is like a **restaurant manager**. Customers (applications) place orders, the kitchen (hardware) cooks, and the manager decides who gets served first, which table is free, and who is allowed in.
- Without an OS, every program would have to talk to the hardware directly and fight with other programs for the CPU and memory.

Layers of a computer system:

```
User
  |
Application programs (browser, Word, games)
  |
System programs (compiler, assembler, loader, editor, utilities)
  |
Operating System (kernel + services)
  |
Hardware (CPU, RAM, disk, I/O devices)
```

Two ways to talk to the OS:

| Interface | Meaning | Example |
|---|---|---|
| CLI (Command-Line Interface) | You type commands | Bash, PowerShell, DOS |
| GUI (Graphical User Interface) | You click icons and windows | Windows desktop, macOS Finder |

### Goals of an OS

- **Primary:** user convenience, program execution environment, fair resource management, security.
- **Secondary:** efficient use of resources (maximum performance), reliability (handle errors gracefully).

### Core functions

```
Process management  : creating, scheduling and terminating processes
Memory management     : allocating and tracking RAM for every running program
File management        : organising how data is stored, named and accessed
Device management       : controlling how the computer talks to hardware via drivers
Security               : controlling who/what can access which resources
```

More detail on each function:

| Function | Key activities |
|---|---|
| Process management | Scheduling (Round Robin, Priority), synchronization (locks, semaphores), deadlock handling, inter-process communication (shared memory, message passing) |
| Memory management | Allocate/free memory, protect one process from another, virtual memory (disk used as extra RAM), compaction |
| File management | File attributes (name, type, size, permissions); operations (create, read, write, delete); access methods (sequential, direct, indexed) |
| Device management | Device drivers, buffering, caching, spooling (printer queue) |
| Protection and security | User authentication, permissions, stop misuse of files/memory/devices, protect against malware |
| Extra functions | Performance monitoring, job accounting (who used how much), error detection (logs, traces) |

**Measuring OS efficiency** (a written question): throughput (jobs finished per unit time), turnaround time, response time, waiting time, CPU utilization, resource utilization, reliability.

### Components of an OS (organisation / architecture)

```
+---------------------------------------------+
|   User interface (shell: CLI / GUI)          |
+---------------------------------------------+
|   System-call interface (API to kernel)      |
+---------------------------------------------+
| Kernel: process mgr | memory mgr | file sys  |
|         device drivers | IPC | security      |
+---------------------------------------------+
|   Hardware                                   |
+---------------------------------------------+
```

How it works in short: the user types a command or clicks -> the **shell** reads it -> the shell makes a **system call** -> the **kernel** switches from user mode to kernel mode, does the job on the hardware -> the result goes back to the user.

### The kernel

```
Kernel : the CORE of the OS, running with full hardware privileges, handling
         process/memory/device management and system calls
```

- Loaded into memory at boot time and stays there until shutdown.
- Runs in **kernel (privileged) mode**; applications run in **user mode**.
- Objectives of the kernel: manage resources (CPU, memory, devices), run programs, provide the hardware interface, give security and protection, keep the system stable, enable IPC.

Kernel types:

| Type | Idea | Examples |
|---|---|---|
| Monolithic (macro) | Whole OS in kernel space; fast, but one bug can crash everything | Unix, Linux |
| Microkernel | Only minimum in kernel; drivers/file system in user space; stable but slower | Minix 3, Mach, QNX |
| Hybrid | Mix of both | Windows NT family, macOS (XNU) |
| Nanokernel | Extremely small, only hardware abstraction | Nemesis |
| Exokernel | Only protection; apps get direct hardware access | MIT Exokernel, Xok |

```
Monolithic (macro) kernel : the ENTIRE OS (file system, drivers, memory
     manager...) runs together in kernel space -> fast, but a bug in any
     part can crash the whole system (Linux)
Microkernel                : only the bare minimum (IPC, basic scheduling,
     memory) runs in kernel space; drivers and file systems run as separate
     USER-space processes -> more stable/modular, but slower due to the
     extra message-passing overhead (QNX, early Windows NT design)
```

| Point | Microkernel | Macro (monolithic) kernel |
|---|---|---|
| Size | Small | Large |
| Speed | Slower (message passing) | Faster (direct calls) |
| Stability | High (driver crash does not kill kernel) | Lower |
| Services run in | User space | Kernel space |
| Example | Minix 3, QNX | Linux, Unix |

### Shell vs kernel (written question)

| Shell | Kernel |
|---|---|
| Outer layer, interface to the user | Inner core, interface to hardware |
| Reads and interprets commands | Executes the real work (memory, CPU, devices) |
| Can be replaced (bash, zsh, csh) | Only one kernel runs |
| Runs in user mode | Runs in kernel mode |

### Firmware vs OS (written question)

| Firmware | Operating System |
|---|---|
| Small program stored permanently in ROM/flash on a device | Large program stored on disk, loaded into RAM |
| Controls basic hardware functions (BIOS, router, TV) | Manages all resources and runs applications |
| Rarely updated | Updated often |
| Runs first at power-on | Loaded by the bootstrap/firmware |

### Types of operating systems

```
Batch OS         : groups similar jobs and runs them one after another,
                    with no direct user interaction
Time-sharing OS   : rapidly switches between many users' processes, so each
                    feels like they have the machine to themselves
Real-time OS      : must respond to events within a strict DEADLINE
Distributed OS     : many independent computers appear as ONE system
Network OS          : runs on a server, manages shared files/printers/users
                    for a network
```

| Type | Advantages | Disadvantages | Applications |
|---|---|---|---|
| Batch | High throughput, no idle between jobs | Poor CPU use during I/O, long response, no interaction | Payroll, insurance, bank statements |
| Multiprogramming | CPU rarely idle | Needs lots of RAM, complex, security risk | Banking, railway servers |
| Time-sharing / multitasking | Fair CPU share, low idle time | One failure hits all users, data security | UNIX, Windows terminal services |
| Multiprocessing | Faster, fault tolerant | Costly hardware, complex OS | Linux, macOS, Unix |
| Distributed | One node failure does not stop all, easy expansion | Network failure hurts, complex software | LOCUS, Amoeba |
| Network | Central management, remote access | Server dependence, costly | Windows Server, Linux, Unix |
| Real-time | Predictable, reliable | Limited multitasking, complex | Airbag, medical, robots |
| Mobile | Easy interface, many apps | Battery, malware, fragmentation | Android, iOS |

**Real-time system** (written): a system that must respond within a strict time limit. **Hard real-time** = a missed deadline is a failure (airbag, pacemaker). **Soft real-time** = an occasional miss is tolerable (video streaming, games). Recommended RTOS: VxWorks, QNX, FreeRTOS (not from GfG).

### Multiprogramming, multitasking, multiprocessing, multithreading

```
Multiprogramming  : several programs are kept in memory at once, so the CPU
                     switches to another job whenever one is waiting on I/O
                     -- this is what makes a SINGLE CPU look busy all the time
Multitasking       : the user-facing version of multiprogramming, with FAST
                     switching so it feels like several programs run "at once"
Multiprocessing     : uses MORE THAN ONE physical CPU/core to genuinely run
                     tasks in parallel
```

| Point | Multiprogramming | Multitasking | Multiprocessing | Multithreading |
|---|---|---|---|---|
| CPUs used | One | One | Two or more | One or more |
| Switch trigger | When a job waits for I/O | Time quantum expires (Round Robin) | Not needed, truly parallel | Between threads of one process |
| Goal | Keep CPU busy | Fast response, interactivity | Speed + reliability | Responsiveness, cheap switching |
| Memory | Each program own space | Each task own space | Each process own space | Threads share memory |

**How multiprogramming works on a uniprocessor** (written): keep many jobs in the job pool in RAM. The CPU runs job A. When A asks for I/O, the OS saves A's state and gives the CPU to job B. When A's I/O finishes, A returns to the ready queue. The CPU never waits for I/O, so utilization rises.

```
   WITHOUT multiprogramming          WITH multiprogramming

   A: [CPU][--- I/O wait ---]        A: [CPU][--- I/O ---]      [CPU]
   B:                      [CPU]     B:       [CPU][-- I/O --]
                                     C:             [CPU]
        CPU IDLE during every             CPU always has
        I/O wait  =  wasted               something to run
```

**The whole idea: I/O is thousands of times slower than the CPU, so while one job waits for
a disk the CPU would otherwise sit idle.** Multiprogramming keeps several jobs in memory
and switches to another whenever the current one blocks — which is what raises **CPU
utilisation** and **throughput**.

| Concept | What it means |
|---|---|
| **Multiprogramming** | several jobs in memory; the CPU switches when one **blocks** |
| **Multitasking (time-sharing)** | switches on a **timer** as well, so many users get quick response |
| **Multiprocessing** | **more than one CPU/core** genuinely running at the same instant |
| **Multithreading** | one process split into **threads sharing its memory** |

**Multiprogramming vs multiprocessing is the pair examiners separate: multiprogramming is
about one CPU shared cleverly, multiprocessing is about actually having several CPUs.**

The cost is **context switching** — saving one process's PCB and loading another's — which
is **pure overhead doing no useful work**, so the OS balances responsiveness against the
switching cost.

Multitasking vs multiprocessing: multitasking = many tasks on ONE CPU by quick switching (illusion of parallelism); multiprocessing = many tasks on MANY CPUs (real parallelism). Multitasking vs multiprogramming: multitasking = multiprogramming + time-sharing (Round Robin quantum), so it also gives good response time.

Batch vs time-sharing vs real-time:

| Point | Batch | Time-sharing | Real-time |
|---|---|---|---|
| User interaction | None | High (multiple users) | Deadline-driven |
| Goal | Throughput | Fairness/response | Guaranteed timing |
| Example use | Payroll processing | A university's shared server | Airbag control, flight systems |

**Blocking vs buffering** (Bangla written question): *blocking* = a process is suspended until its I/O completes (it waits); *buffering* = data is kept in a temporary memory area so the fast CPU and slow device can work at different speeds, without making the process wait for each byte.

### Context switching

Saving the state (registers, program counter) of the process currently using the CPU, and loading the saved state of the next process — this is what lets the CPU jump between processes.
```
Process A running -> interrupt/time-quantum expires -> SAVE A's state in
its PCB -> LOAD B's state from its PCB -> Process B running
```

- Context switch time is pure **overhead** (no useful work is done during it).
- Triggers: time quantum over, higher-priority process arrives, I/O request, interrupt.

### Short definitions asked in exams

| Term | Meaning |
|---|---|
| Program | Passive set of instructions stored on disk |
| Process | A program in execution (active) |
| Kernel | Core of the OS |
| Socket | Endpoint of a two-way network communication (IP address + port) |
| Cache | Small fast memory between CPU and RAM storing recently used data |
| Virtual memory | Uses disk as an extension of RAM so large programs can run |
| RAID | Combines several disks for speed and/or fault tolerance |
| DOS | Disk Operating System: single-user, command-line OS (MS-DOS) |
| I/O manager (Windows NT) | Sub-components include file system drivers, device drivers, cache manager, plug-and-play manager, power manager (verify, not from GfG) |

### Booting

**Booting** = the process of starting the computer and loading the OS kernel into RAM.

1. Power on -> CPU runs the **bootstrap program / BIOS (or UEFI)** stored in **ROM/firmware**.
2. **POST** (Power-On Self-Test) checks RAM, keyboard, disk and other hardware.
3. BIOS finds a boot device (HDD, USB, CD, network via PXE) and reads the first sector, the **MBR** (Master Boot Record).
4. The MBR has the boot loader code (446 bytes), partition table (64 bytes, four 16-byte entries) and signature 55AA (2 bytes) = 512 bytes.
5. The **boot loader** loads the OS kernel into RAM and hands over control.
6. The kernel starts system services; the login screen appears.

| MBR | GPT |
|---|---|
| Up to 4 primary partitions | Up to 128 |
| Max disk 2 TB | Huge (about 9.4 ZB) |
| No redundancy | Backup copy + CRC check |
| Used with BIOS | Used with UEFI |

- **Bootstrap program** is stored in **ROM** (firmware). The first thing loaded at startup is the BIOS/bootstrap, then the boot loader, then the OS kernel.
- Cold boot = starting from power off; warm boot = restart without power off.

### Other facts seen in exams

- **Linux**: free, open-source, Unix-like kernel created by Linus Torvalds (1991). Open-source OSes: Linux, Android (base), FreeBSD.
- **Embedded OS** examples: VxWorks, QNX, Embedded Linux, FreeRTOS, Windows CE (verify).
- **Windows Registry**: database holding the configuration settings of Windows and installed programs (answer to "which contains configuration information of a window").
- **"Access denied"** is the message when you lack permission to open a folder.
- **passwd** with no argument changes the password of the current (logged-in) user.
- Server OS where security is a big concern: Linux/Unix (or Windows Server with proper hardening); in exams, "Linux/UNIX" is the usual answer.
- OS by IBM: OS/2 (and earlier OS/360, AIX, z/OS).
- First 64-bit OS: exam answers vary; commonly given as Windows XP 64-bit Edition / Linux on Alpha (verify).
- System calls = the interface between a process and the OS.

### Common exam traps & quick MCQ facts

- OS = resource manager + interface between user and hardware.
- Kernel = core; shell = outer layer/interpreter.
- Monolithic kernel: fast, less stable. Microkernel: stable, slower.
- Multiprogramming increases **CPU utilization** (reduces idle time); it needs more RAM.
- Multitasking = multiprogramming + Round Robin time slice.
- Multiprocessing needs 2+ CPUs; gives fault tolerance.
- Time-sharing goal = response time; batch goal = throughput.
- Hard real-time: strict deadline (airbag); soft: video streaming.
- Bootstrap program lives in ROM; BIOS runs POST first.
- MBR = first sector, 512 bytes; signature 55AA.
- Context switch is overhead; PCB stores the saved state.
- "A system that manages high interaction between processes and is useful for high-speed/real-time processing" = real-time (or multiprocessor-type) OS; pick Real-time unless options differ.
- Linux is open source; Windows is not.
- Registry = Windows configuration database.

### How to answer the previous questions

- **Define OS / functions / components / architecture:** give the definition, the five core functions table, and the architecture diagram (shell -> system calls -> kernel -> hardware).
- **Kernel + objectives, shell vs kernel, micro vs macro kernel:** use the kernel section and the two comparison tables.
- **Differences (multitasking vs multiprocessing / multiprogramming; batch, time-sharing, real-time; firmware vs OS):** use the comparison tables, each with 4-5 points plus an example.
- **How multiprogramming works on one CPU:** job pool, CPU switch on I/O wait, diagram above.
- **Context switching:** save PCB of old, load PCB of new, overhead, triggers.
- **Define socket/kernel/process/program/multiprogramming/context switch:** one line each from the definitions table.
- **Booting / bootstrap location / what loads first:** BIOS in ROM -> POST -> MBR -> boot loader -> kernel.
- **Real-time OS question (RTOS recommended):** real-time OS such as VxWorks/QNX.
- **Embedded OS, Linux, first 64-bit OS, registry, access denied, passwd:** quick facts above.
- **Efficiency measures:** throughput, turnaround, response, waiting time, CPU utilization.

*Source (GfG): Introduction to Operating System, Functions of Operating System, Types of Operating Systems, Kernel in Operating System, MBR (Master Boot Record), Multiprogramming vs Multitasking vs Multiprocessing — https://www.geeksforgeeks.org/operating-systems/introduction-of-operating-system-set-1/, https://www.geeksforgeeks.org/operating-systems/functions-of-operating-system/, https://www.geeksforgeeks.org/operating-systems/types-of-operating-systems/, https://www.geeksforgeeks.org/operating-systems/kernel-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/mbr-master-boot-record/, https://www.geeksforgeeks.org/operating-systems/difference-between-multitasking-multithreading-and-multiprocessing/*

**Previous MCQ questions:**
- **The ______ system may manage a high degree of interaction between processes and is very useful for high speed and real-time processing.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*
- **Which one is an embedded operating system?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **Which initial program is called at the starting of a computer?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
- **What is the mean of the Booting in the system?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*
- **What is LINUX?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*
- **Where is the Boot strapping program stored?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*
- **Which one of the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **In a computer, folder opening is denied by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **Which of the following contains configuration information of a window?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*
- **Who preside the interface between a process and the OS?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **Which O/S is recommended for real time system?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*
- **Which OS is recommended for real time systems?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **Which one loads first when you boot up your Computer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **Generally what type of server OS is chosen, where security concern is a great issue?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **The command password issued without an argument with change the password of –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **Multiprogramming systems ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **Difference Between Firmware and OS.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **Define: Socket, Kernel, Process, Program, Multiprogramming, Context Switching; Explain Preemptive Priority Scheduling algorithm with illustration; Explain LRU and NRU Page Replacement algorithm.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 302 (ET: BIBM)]*
- **Explain how can multiprogramming be achieved on a uniprocessor system?** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 379 (ET: BUET)]*
- **Write the difference between shell and kernel?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*
- **DOS কী? অপারেটিং সিস্টেমের কাজ ও প্রকারভেদ ব্যাখ্যা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 407 (ET: N/A)]*
- **Write down the difference between Multitasking and Multiprocessing.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*
- **(b) What is the difference between micro kernel and macro kernel in the context of OS?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **অথবা, (ক) Blocking এবং Buffering OS এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 610 (ET: N/A)]*
- **(গ) Real Time System বলতে কী বোঝায় ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*
- **Explain context switching in Operating System.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*
- **Which Operating system is considered as an Open source?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **What is kernel? Write down the objectives of kernel.** *[SPCB Sub-Assistant Programmer 2022 compact it 740 (ET: N/A)]*
- **IBM প্রতিষ্ঠান কর্তৃক কোন Operating System প্রস্তুত করা হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **Explain: Kernel, Cache, Virtual Memory and RAID.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 872-873 (ET: N/A)]*
- **(a) Briefly describe the function that measure the efficiency of an operating system.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1025 (ET: N/A)]*
- **What is the difference between micro kernel and macro kernel? What are the sub components of I/O manager in Windows NT?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1052-1053 (ET: BUET)]*
- **What is operating System? What are the main components of operating System?** *[Bangladesh Competition Commission Programmer 2019 compact it 1059 (ET: DU)]*
- **(গ) Operating System-এর সংগঠন সহ কাজ উল্লেখ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1067-1068 (ET: N/A)]*
- **(খ) Time shearing operating system and Real time operating system-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072 (ET: N/A)]*
- **(ক) মাল্টি প্রোগ্রামিং অপারেটিং সিস্টেম কী? সচিত্র বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1092 (ET: N/A)]*
- **Discuss the Operating System architecture and how it works?** *[BINA Assistant Programmer 2019 compact it 1155 (ET: IBA)]*
- **Difference between Multiprocessing and Multitasking.** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1169 (ET: N/A)]*
- **Difference between Multitasking and Multiprogramming.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*
- **Explain the functionalities of operating system.** *[ICT Ministry Assistant Programmer 2017 compact it 1239-1240 (ET: N/A)]*

## Deadlock & Resource Allocation (6, 25)

### What is a deadlock?

A **deadlock** is a situation where a group of processes are each waiting for a resource that another process in the same group is holding, so **none of them can ever proceed**.

- Analogy: two cars meet on a narrow bridge, neither can go forward or reverse. Or four cars at a crossing, each waiting for the car on its right.
- A deadlocked process stays in the waiting state forever; only outside action (kill a process, take a resource) can break it.

Simple two-process scenario:

1. P1 holds R1. P2 holds R2.
2. P1 now requests R2 (held by P2) so P1 waits.
3. P2 now requests R1 (held by P1) so P2 waits.
4. Neither can continue: **deadlock**.

![Resource allocation graph with deadlock: processes P1, P2 and P3 drawn as circles and resources R1, R2, R3 and R4 drawn as rectangles containing dots for their instances; request arrows run from processes to resources and assignment arrows from resource instances to processes, forming a cycle](images/resource-allocation-graph.webp)

*Two shapes and two arrow directions, and the whole method follows. A **circle is a process**, a **rectangle is a resource**, and the **dots inside a rectangle are its instances**. An arrow **from a process to a resource is a request edge** ("P1 wants R1"); an arrow **from a resource to a process is an assignment edge** ("R1 is held by P2"). Now the rule, and note the important qualification: **if every resource has only one instance, a cycle means deadlock**. But if some resource has **multiple instances, a cycle is only a possibility of deadlock, not proof** — another holder may still release an instance and break it. That is exactly why the graph above needs checking rather than just eyeballing, and why detection algorithms reduce the graph instead of only looking for cycles. (Diagram: GeeksforGeeks, "Resource Allocation Graph (RAG) in Operating System".)*

Two typical situations where deadlock occurs: (a) two processes each lock two files/printers in opposite order; (b) a database where transaction T1 locks row A and wants B while T2 locks B and wants A.

### The four necessary conditions (Coffman conditions)

All four must hold **at the same time** for a deadlock to be possible.
```
1. Mutual Exclusion   : a resource can be held by only ONE process at a time
2. Hold and Wait       : a process holds one resource while WAITING for another
3. No Preemption        : a resource cannot be forcibly taken away; it must
                         be released voluntarily
4. Circular Wait         : P1 waits for a resource held by P2, P2 waits for
                         one held by P3, ... , which waits for one held by P1
```
- Breaking **any one** of these four conditions prevents deadlock — this is the basis of **deadlock prevention**.
- They are **necessary but not sufficient**. Example showing they are not sufficient: with a resource type that has several instances, a cycle can exist in the graph, yet a process outside the cycle holds a free instance and will release it, so the cycle resolves itself and no deadlock happens. (The word "necessary and sufficient" in some question statements is loose; the safe answer is: the four are *necessary*; for single-instance resources a cycle is *also sufficient*.)
- Can a single process deadlock itself? In the classic model, no: circular wait needs at least two processes. (A process that waits for a resource it already holds and which is non-reentrant is a degenerate self-deadlock, but it is not a Coffman circular wait.)

Characteristics of deadlock: processes wait indefinitely, resources are held but unused, no progress, only external intervention helps.

### Handling strategies

```
Prevention   : design the system so one of the 4 conditions can NEVER hold
Avoidance     : allow all 4 conditions, but check EVERY request in advance
              and refuse any that could lead to an unsafe state (Banker's
              Algorithm)
Detection & Recovery : let deadlock happen, detect it (e.g. with a
              resource-allocation graph cycle check), then recover by
              killing/rolling back a process
Ignore (Ostrich algorithm) : do nothing -- what most general-purpose OSes
              (Linux, Windows) actually do, since deadlocks are rare enough
              that prevention/avoidance overhead isn't worth paying always
```

### Deadlock prevention — attack each condition

| Condition attacked | Method | Drawback |
|---|---|---|
| Mutual exclusion | Make resources sharable (read-only files) | Printers, tape drives cannot be shared |
| Hold and wait | Request ALL resources before start, OR release held resources before asking for new ones | Low resource use, starvation |
| No preemption | If a request fails, release everything held and retry later | Hard for printers; can cause livelock |
| Circular wait | Number all resources; request only in increasing order | Programmers must follow the order |

**Livelock** = processes keep changing state in response to each other but make no progress (unlike deadlock where they are blocked).

### Deadlock detection and recovery

**Resource Allocation Graph (RAG)**: processes = circles, resources = squares (dots = instances). Request edge: process -> resource. Assignment edge: resource -> process.

| RAG situation | Result |
|---|---|
| No cycle | No deadlock |
| Cycle, every resource single-instance | Deadlock certain |
| Cycle, multi-instance resources | Deadlock possible (check further) |

Why RAG for detection? It shows the "who waits for whom" picture; a cycle exposes circular wait immediately. A **wait-for graph** (resources removed) is the simplified form.

**Recovery:**
- Process termination: kill all deadlocked processes, or kill one at a time until the cycle breaks.
- Resource preemption: take a resource from a victim, roll the victim back, avoid starving the same victim.

### Banker's Algorithm — deadlock avoidance

Before granting a resource request, it checks whether the resulting state is still **safe** (some order exists in which every process can still finish).

Data structures (n processes, m resource types):

| Name | Size | Meaning |
|---|---|---|
| Available | m | Free instances of each type |
| Max | n x m | Maximum each process may ever need |
| Allocation | n x m | Currently held |
| Need | n x m | Max - Allocation |

```
Need[i] = Max[i] - Allocation[i]      for each process i

A request is granted ONLY IF:
   1. Request <= Need[i]        (the process isn't asking for more than
                                  it declared it might need)
   2. Request <= Available       (enough of the resource is actually free)
   3. The resulting state is still SAFE (some finish-order exists)
```

**Safety algorithm**: Work = Available; Finish[i] = false for all. Find i with Finish[i] = false and Need[i] <= Work. Then Work = Work + Allocation[i]; Finish[i] = true. Repeat. If all Finish are true, the state is SAFE.

**Safe state** = a safe sequence exists. **Unsafe state** = no safe sequence; deadlock is possible (not certain).

```
Safe sequence example: <P1, P3, P4, P0, P2> means running the processes in
that order, each one finishing and releasing its resources, never runs out
of any resource for the next one in line.
```

#### Worked example 1 (the classic exam snapshot): A=10, B=5, C=7

```
        Allocation    Max        Need (Max-Alloc)
        A B C         A B C      A B C
P0      0 1 0         7 5 3      7 4 3
P1      2 0 0         3 2 2      1 2 2
P2      3 0 2         9 0 2      6 0 0
P3      2 1 1         2 2 2      0 1 1
P4      0 0 2         4 3 3      4 3 1
Available = (3, 3, 2)
```
(This is the common textbook version of the snapshot; some papers use the GfG numbers below. Always recompute from the table given in YOUR question.)

Safety run: Work = (3,3,2).
- P1 need (1,2,2) <= (3,3,2) -> run. Work = (3,3,2)+(2,0,0) = (5,3,2).
- P3 need (0,1,1) <= (5,3,2) -> run. Work = (5,3,2)+(2,1,1) = (7,4,3).
- P4 need (4,3,1) <= (7,4,3) -> run. Work = (7,4,5).
- P0 need (7,4,3) <= (7,4,5) -> run. Work = (7,5,5).
- P2 need (6,0,0) <= (7,5,5) -> run. Work = (10,5,7).
- Safe sequence: **P1, P3, P4, P0, P2**. State is **safe**.

Request check (P1 asks (1,0,2)): Request <= Need (1,2,2) yes; Request <= Available (3,3,2) yes; pretend to grant: Available = (2,3,0), P1 Alloc = (3,0,2), P1 Need = (0,2,0). Run the safety algorithm again; if a safe sequence still exists, grant it.

#### Worked example 2 (GfG version): A=10, B=5, C=7

```
        Allocation    Max        Need
        A B C         A B C      A B C
P0      0 0 1         7 6 3      7 6 2
P1      3 0 0         3 2 2      0 2 2
P2      1 0 1         8 0 2      7 0 1
P3      2 3 2         2 1 2      0 0 0
P4      0 0 3         5 2 3      5 2 0
Available = (2, 3, 2)
```
Safe sequence found by GfG: P1 -> P3 -> P4 -> P0 -> P2.

#### Worked example 3: unsafe state

3 processes, 7 instances of one resource. Allocations P1=2, P2=3, P3=1 (total 6), so Available = 1. Max: P1=4, P2=5, P3=3, so Needs: 2, 2, 2. No process can finish with only 1 free: **unsafe**.

### Quick "is deadlock possible" check

```
For N processes, each needing at most M units of a resource, with R total
units available:

Deadlock is IMPOSSIBLE if:  R >= N(M-1) + 1
```
```
Example: 6 identical resources, each process needs at most 2.
    6 >= N(2-1)+1  =>  N <= 5   -- up to 5 processes are ALWAYS safe.
    Only with 6 processes each holding 1 and wanting 1 more can deadlock occur.
```

More solved examples:

- **6 tape drives, each process may need 3. Max processes guaranteed deadlock free?** 6 >= N(3-1)+1 = 2N+1 -> N <= 2.5 -> **N = 2**.
- **General sufficient condition (n processes, m identical resources, max need S_i):** deadlock cannot occur if **S_1 + S_2 + ... + S_n < m + n** (sum of all maximum needs is less than m + n).
- **P processes, each max m, total r resources (written question):** deadlock free if r >= P(m-1) + 1.
- **12 tape drives; P0 max 10 (holds 5), P1 max 4 (holds 2), P2 max 9 (holds 2).** Available = 12 - 9 = 3. Need: P0=5, P1=2, P2=7. P1 (2<=3) runs -> available 5. P0 (5<=5) runs -> available 10. P2 (7<=10) runs. Safe sequence: **P1, P0, P2**.

### Deadlock in databases (written question)

Three basic techniques to control deadlocks:
1. **Prevention**: lock all items up front, or order the locks; schemes **wait-die** and **wound-wait** use transaction timestamps.
2. **Detection and recovery**: build a **wait-for graph**; a cycle means deadlock; abort a victim transaction (usually the cheapest) and roll it back.
3. **Timeouts**: a transaction that waits too long is aborted and retried.

### Comparison table

| Strategy | When it acts | Cost | Example |
|---|---|---|---|
| Prevention | Design time | Low resource use | Resource ordering |
| Avoidance | At each request | Needs max demand known | Banker's algorithm |
| Detection + recovery | After it happens | Periodic graph check | RAG / wait-for graph |
| Ignore | Never | Zero | Ostrich (Linux, Windows) |

### Common exam traps & quick MCQ facts

- Four conditions: mutual exclusion, hold and wait, no preemption, circular wait. Remove ONE to prevent deadlock.
- **Banker's algorithm = deadlock avoidance** (Dijkstra).
- "Not a deadlock handling strategy": options like "deadlock enforcement/ creation / production" are the odd ones; real ones are prevention, avoidance, detection+recovery, ignoring.
- Unsafe state does not always mean deadlock; deadlock means unsafe state.
- Safe sequence may not be unique.
- Cycle in RAG: single instance = deadlock; multi instance = maybe.
- Deadlock-free formula: R >= N(M-1)+1.
- Starvation is different: a process waits a long time but others progress; deadlock = nobody progresses.
- Request and release of resources are done through **system calls** (answer to the BPSC question).
- Ostrich algorithm = ignore deadlock.
- Resource ordering kills circular wait; "request all at start" kills hold-and-wait.

### How to answer the previous questions

- **Define deadlock / draw its diagram / explain with scenario:** definition, 2-process scenario, the P1-R2-P2-R1 diagram.
- **Four conditions (many variants):** list the four with one line each; add "all four must hold together".
- **Conditions are not sufficient / single process deadlock / necessary and sufficient:** use the note under the four conditions (multi-instance cycle example; single process cannot make a circular wait).
- **Deadlock handling / how to remove deadlock:** prevention, avoidance, detection+recovery, ostrich, with the prevention table and recovery methods.
- **Circular wait explanation:** P1->P2->P3->P1 chain of waits.
- **Why RAG for detection:** cycle = circular wait; single instance cycle = deadlock.
- **Banker's matrix questions (need matrix, safe/unsafe, request check, safe sequence):** Need = Max - Allocation, run the safety algorithm step by step as shown.
- **Resource count questions (6 resources, 6 tapes, P/m/r):** use R >= N(M-1)+1; for "which N could lead to deadlock" pick N above the limit (N=6 in the 6-resource, max-2 case).
- **Scenario with resources A and B and two processes (DPDC):** draw who holds what, check for a cycle; if both end up waiting on each other = deadlock; if one acquires both in order = no deadlock.
- **Database deadlock techniques:** the three techniques above.

*Source (GfG): Conditions for Deadlock in Operating System, Banker's Algorithm in Operating System, Deadlock Prevention, Resource Allocation Graph — https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/, https://www.geeksforgeeks.org/bankers-algorithm-in-operating-system-2/, https://www.geeksforgeeks.org/operating-systems/deadlock-prevention/, https://www.geeksforgeeks.org/operating-systems/resource-allocation-graph-rag-in-operating-system/. Wait-die/wound-wait, textbook snapshot table and S_i sum rule: (not from GfG)*

**Previous MCQ questions:**
- **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Which one of the following is the deadlock avoidance algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which of the following is not a deadlock handling strategy?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*
- **A system has 12 magnetic tape drives and 3 processes: PO, PI, and P2. Process PO requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. The current allocation tape drives of processes P0, PI and P2 is 5, 2, 2, respectively. Which of the following sequence is a safe sequence?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **A computer system has 6 type drives and each process may need 3 type drives. What is the maximum number of processes than is guaranteed to be deadlock free?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **The request and release of resources are-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **What is Deadlock? Given a scenery and find out the process is face deadlock sitiation?** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)]*
- **The four conditions that are necessary for a resource deadlock to occur are mutual exclusion, hold and wait, no preemption and circular wait. Give an example to show that these conditions are not sufficient for a resource deadlock to occur.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*
- **(a) Define operating system. Why resource allocation graph used for deadlock detection?** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*
- **What is Deadlock? Write Conditions for Deadlock and also write Deadlock.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*
- **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). (a) Need matrix (b) Safe state or Unsafe. Snapshot at time T_0.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1321 (ET: DU)]*
- **(a) Explain Circular wait deadlock.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 415 (ET: BUET)]*
- **Give the necessary conditions for deadlock to occur. Is it possible to have deadlock involving only a single process? Explain your answer.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 422 (ET: BIBM)]*
- **Deadlock এর চারটি শর্ত লিখ।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*
- **What is deadlock? Draw its diagram.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*
- **(ক) Deadlock কী? Deadlock Handling করার বিভিন্ন উপায়সমূহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 413 (ET: N/A)]*
- **What are the four necessary condition of deadlock in an operating system?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*
- **(a) What is deadlock in operating system (OS)? What are the four necessary and sufficient conditions behind deadlock?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **(b) A system has P processes each needing a maximum of m resources and a total of r resources available. Which conditions must hold to make the system deadlock free?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*
- **Name and define characteristics properties of the Deadlock situation in a computer system.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*
- **(b) What are the conditions for deadlock situations? Explain briefly.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*
- **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). Snapshot at time T_0. Check that Request ≤ Available. Executing safety algorithm shows that sequence ⟨P_1, P_3, P_4, P_0, P_2⟩ satisfies safety requirement.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 855 (ET: N/A)]*
- **(a) What is Artificial Intelligence (AI)? What are the necessary conditions for a deadlock in an operating system?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*
- **What is Deadlock? Explain two situations where deadlock condition occurs.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **A, B two resources. Two processes (P1 and P2) share these resources. When a process request for a resources, if that resource is free then it will be allocated with that resources. If the resources are not free then the process will halt. Now the scenario is:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 973 (ET: BUET)]*
- **What is Operating Systems Deadlock? কীভাবে Deadlock দূর করা যায়?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
- **(d) Define Deadlock. Write down the necessary conditions for deadlock.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*
- **Four condition of deadlock in Operating System. Suppose, n processes, P_1, P_2...P_n share m identical resource units which can be reserved and released one at a time. The maximum resources request of process P_i is S_i, where S_i>0. Which one is sufficient condition for ensuring that deadlock doesn't occur?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*
- **(b) What are the conditions for a deadlock situation?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*
- **Describe three basic techniques that exist to control deadlocks in databases. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 312-313]]*
- **What are the four necessary conditions for a deadlock to occur?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

## Virtual Memory & Page Replacement (Thrashing) (10, 17)

### What is virtual memory?

**Virtual memory** lets a program behave as though it has more memory than the computer actually has, by keeping only the pages currently needed in RAM and leaving the rest on disk.

- Programs use **virtual addresses**; the OS (with the MMU) converts them to **physical addresses** while the program runs.
- Only the needed parts of a program sit in RAM. The rest stay in the **swap space / page file** on the hard disk or SSD.
- Analogy: your desk is RAM (small, fast), the cupboard is the disk (big, slow). You keep on the desk only the books you are using now.

Why virtual memory is needed (written question):
- Run programs **larger than RAM**.
- Run **more programs at once** (higher degree of multiprogramming, better CPU use).
- **Isolation**: each process has its own address space, so one cannot read another's memory.
- Programmers do not worry about how much RAM exists.
- Less need to buy more RAM immediately.

How it works (short): CPU gives a virtual address -> page table lookup -> if the page is in RAM, use it -> if not, a **page fault** brings it from disk.

Two ways to build it:

| Method | Idea |
|---|---|
| Paging | Fixed-size **pages** (virtual) mapped to fixed-size **frames** (RAM); unused pages go to the swap file |
| Segmentation | Variable-size segments tracked by a segment table |

**Relationship between paging and virtual memory:** virtual memory is the concept (illusion of big memory); paging (specifically **demand paging**) is the common technique used to implement it. The memory-management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is **paging**.

**Demand paging:** a page is brought into RAM only when it is first referenced (lazy loading).

| Point | Virtual memory | Physical (main) memory |
|---|---|---|
| Location | Partly on disk (swap) | RAM chips |
| Size | Can exceed physical RAM | Fixed, limited |
| Speed | Slower (disk-backed) | Fast |
| Cost | Cheaper per byte | Costlier |
| Access | Indirect (paging/swapping) | Direct by CPU |
| Purpose | Let programs bigger than RAM run | Actual working storage |

Advantages: bigger programs, more multiprogramming, protection, automatic memory management.
Disadvantages: slower (disk I/O), possible thrashing, extra OS complexity, more disk wear.

Facts for MCQs: virtual memory is located on the **hard disk** (secondary storage); **swap space** exists on the hard disk; the page file/swap partition is used along with RAM as virtual memory.

**Effective Access Time (EAT)** with page fault rate p:
```
EAT = (1 - p) x m + p x s
m = main memory access time, s = page-fault service time
```
Example: m = 200 ns, s = 8 ms = 8,000,000 ns, p = 1/1000. EAT = 0.999 x 200 + 0.001 x 8,000,000 = 199.8 + 8000 = about 8200 ns. A tiny fault rate slows memory about 40 times, so p must be very small.

**Cache memory (short note):** a small, very fast memory between CPU and RAM that holds recently/frequently used data (levels L1, L2, L3). Hit = data found in cache; miss = fetch from RAM. It speeds up access (locality of reference). Virtual memory makes RAM look bigger; cache makes RAM look faster.

### Page faults and page replacement

A **page fault** occurs when a program references a page that is **not currently in RAM**, forcing the OS to fetch it from disk. If RAM is full, the OS must first **evict** (replace) some existing page.

Steps of page-fault handling:
1. CPU references a page; the page-table valid bit says "not in memory" -> trap to OS.
2. OS checks the reference is legal (otherwise terminate the process).
3. OS finds a free frame (or picks a victim page with a replacement algorithm; writes it back if modified/dirty).
4. OS reads the needed page from disk into the frame.
5. Page table is updated; the instruction restarts.

![Virtual memory diagram showing a process's virtual address space mapped by the memory management unit onto physical RAM frames, with pages not currently in RAM held in secondary storage on disk](images/virtual-memory.webp)

*Virtual memory lets a process **run even though only part of it is in RAM**. Follow a reference: the page is either **present in RAM** (the page table entry's **valid bit** is set) and the access completes, or it is **not**, which raises a **page fault** — the OS then finds the page on disk, loads it into a free frame, updates the page table and **restarts the instruction**. Loading pages only when they are referenced is **demand paging**. If a frame must be freed first, a **page replacement algorithm** chooses the victim: **FIFO** (simple, but suffers **Belady's anomaly** where more frames can mean more faults), **Optimal** (replace the page needed furthest in the future — unimplementable, used as the benchmark) and **LRU** (replace the least recently used, the practical approximation). The effective access time is **(p x page-fault service time) + (1 - p) x memory access time**, so even a tiny fault rate dominates. Too many faults and the system **thrashes** — it spends all its time paging and none computing. (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*
Every reference either hits directly in RAM, or triggers the whole fetch-and-possibly-evict cycle that page replacement algorithms are designed to make as cheap as possible.

```
FIFO (First-In-First-Out)
    Evicts the OLDEST page in memory, regardless of how often it's used.
    Simple, but suffers BELADY'S ANOMALY -- adding MORE frames can
    sometimes INCREASE the number of page faults, which is counter-intuitive.

LRU (Least Recently Used)
    Evicts the page that hasn't been used for the LONGEST time. Performs
    much better than FIFO in practice, and does NOT suffer Belady's
    anomaly, but is more expensive to track exactly.

Optimal
    Evicts the page that WON'T BE USED for the longest time in the FUTURE.
    Gives the fewest possible faults -- but is IMPOSSIBLE to implement for
    real, since the OS cannot see the future; used only as a theoretical
    benchmark to judge other algorithms against.
```

Other algorithms: **MRU** (evict most recently used), **Second Chance / Clock** (FIFO plus a reference bit), **NRU** (Not Recently Used, uses reference and modify bits), **LFU** (least frequently used), **Random**.

| Algorithm | Victim | Belady's anomaly? | Practical? |
|---|---|---|---|
| FIFO | Oldest loaded | Yes | Yes, simple |
| LRU | Least recently used | No (stack algorithm) | Yes, needs hardware/counters |
| Optimal | Used farthest in future | No | No (benchmark only) |
| NRU / Clock | Based on reference bits | Clock may (like FIFO) | Yes |

**Belady's anomaly:** with FIFO, more frames can cause MORE faults. Classic string `1 2 3 4 1 2 5 1 2 3 4 5`: FIFO has 9 faults with 3 frames but **10 faults with 4 frames**; LRU has 10 with 3 and 8 with 4 (it behaves normally). The reason: LRU and Optimal are **stack algorithms** (pages in N frames are always a subset of pages in N+1 frames).

### Worked examples — counting page faults (all verified by stepping through)

#### Example 1: reference string `7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1`, 3 frames, initially empty

| Algorithm | Page faults |
|---|---|
| FIFO | **15** |
| LRU | **12** |
| Optimal | **9** |

FIFO walk-through (frames show oldest first): 7 [7] F; 0 [7 0] F; 1 [7 0 1] F; 2 replaces 7 -> [0 1 2] F; 0 hit; 3 replaces 0 -> [1 2 3] F; 0 replaces 1 -> [2 3 0] F; 4 replaces 2 -> [3 0 4] F; 2 replaces 3 -> [0 4 2] F; 3 replaces 0 -> [4 2 3] F; 0 replaces 4 -> [2 3 0] F; 3 hit; 2 hit; 1 replaces 2 -> [3 0 1] F; 2 replaces 3 -> [0 1 2] F; 0 hit; 1 hit; 7 replaces 0 -> [1 2 7] F; 0 replaces 1 -> [2 7 0] F; 1 replaces 2 -> [7 0 1] F. Count = 15.

Method for LRU: at each fault look backward and evict the page whose last use is oldest. Method for Optimal: look forward and evict the page used farthest away (or never).

#### Example 2: reference `1 3 0 3 5 6 3`, 3 frames
- FIFO: 1 F, 3 F, 0 F, 3 hit, 5 F (evict 1), 6 F (evict 3), 3 F (evict 0) = **6 faults**.
- LRU = 6 faults as well? Let us check: 1,3,0 (3 F); 3 hit; 5 evicts 1 (F=4); 6 evicts 0 (least recent: 0 used at t3? order of use 1(t1),0(t3),3(t4)) -> evicts 0 (F=5); 3 hit. LRU = **5 faults**.

#### Example 3: LRU, 3 frames, reference `4 7 6 1 2 7 2`
4 F, 7 F, 6 F -> frames {4,7,6}. 1 F (evict LRU 4) -> {7,6,1}. 2 F (evict LRU 7) -> {6,1,2}. 7 F (7 was evicted, so it is a fault; evict 6) -> {1,2,7}. 2 hit. Total **6 faults**. Always check whether a page was already evicted before calling it a hit.

#### Example 4: LRU, 3 frames, `4 7 6 1 7 6 1 2 7 2`
4 F, 7 F, 6 F, 1 F (evict 4) {7,6,1}; 7 hit; 6 hit; 1 hit; 2 F (evict 7? recency: 7 used before 6 and 1 -> evict 7) {6,1,2}; 7 F (evict 6) {1,2,7}; 2 hit. Faults = **6**.

#### Example 5: FIFO, 3 frames, `1 3 2 1 4 5 2 3 4 5`
1 F, 3 F, 2 F -> {1,3,2}. 1 hit. 4 F (evict 1) -> {3,2,4}. 5 F (evict 3) -> {2,4,5}. 2 hit. 3 F (evict 2) -> {4,5,3}. 4 hit. 5 hit. Faults = 6, so **replacements = 6 - 3 initial fills = 3** (if the question asks for faults, the answer is 6).

#### Example 6: LRU, `1 2 4 5 2 1 2 4`, memory holds 3 pages and already has pages 1 and 2 (1 came first)
1 hit, 2 hit, 4 F (free frame) {1,2,4}; 5 F (evict LRU = 1) {2,4,5}; 2 hit; 1 F (evict 4) {2,5,1}; 2 hit; 4 F (evict 5) {2,1,4}. Page faults = **4**.

#### Example 7: "minimum" (Optimal) policy, 8 frames, pages 1..64 inserted then 64..1
First 64 references are all faults (64). Frames now hold 57..64. In reverse order 64..57 are hits (8 hits), then 56..1 are 56 faults. Total misses = 64 + 56 = **120** (FIFO, LRU and Optimal all give 120 here).

### Thrashing

**Thrashing** happens when the CPU spends *more time* swapping pages in and out than actually running programs — a system in this state can have very high CPU "busy" readings while getting almost no real work done.

```
Cause : too many processes competing for too little RAM, so each process's
        "working set" (the pages it actively needs right now) keeps getting
        evicted before it's used again -> constant page faults -> constant
        disk I/O -> almost no CPU time left for real computation
```
```
Symptom graph:
   CPU utilisation
        |        __
        |       /  \
        |      /    \___________
        |_____/                  (thrashing begins here -- utilisation
        +-------------------->    COLLAPSES as more processes are added)
              degree of multiprogramming
```

How it grows: low CPU use -> OS adds more processes -> each gets fewer frames -> more page faults -> processes wait on disk -> CPU use falls further -> OS adds even more processes (vicious circle).

Causes: high degree of multiprogramming, too few frames per process, global replacement stealing frames, poor locality.

Effects on performance: very low CPU utilization, long response time, low throughput, heavy disk activity.

Handling techniques:
- **Working Set Model:** WSS_i = pages used in the last delta references by process i. Total demand D = sum of WSS_i. If D > m (frames available) thrashing occurs; suspend a process. If D <= m, fine.
- **Page Fault Frequency (PFF):** set upper and lower limits on the fault rate. Above upper limit: give the process more frames. Below lower limit: take frames away.
- Reduce the degree of multiprogramming, use local replacement, add RAM, improve locality.

| Point | Paging | Thrashing |
|---|---|---|
| Meaning | Memory management scheme (pages <-> frames) | Excessive paging activity |
| Effect | Normal operation | CPU mostly idle, system crawls |

### Common exam traps & quick MCQ facts

- Belady's anomaly occurs in **FIFO** (also Second Chance, Random), never in LRU/Optimal.
- Optimal gives the fewest faults but is not implementable.
- With FIFO, increasing frames may increase **or** decrease the faults ("may increase" is the usual answer).
- Page fault = referenced page not in main memory.
- Replacements = page faults - initial fills (when frames start empty).
- Virtual memory resides on the hard disk; swap space is on disk.
- Virtual memory is implemented by paging (demand paging).
- EAT = (1-p)m + p x s.
- Thrashing = more time paging than executing; CPU utilization drops.
- Cure: working-set model, PFF, lower multiprogramming.
- LRU and Optimal are stack algorithms.
- Page = virtual block; frame = physical block; same size.
- Dirty page = modified; must be written back before replacement.

### How to answer the previous questions

- **Which algorithm suffers Belady's anomaly / what happens when FIFO frames increase:** FIFO; faults may increase.
- **Paging vs virtual memory relationship:** paging is the mechanism that implements virtual memory.
- **Count page faults (FIFO/LRU/Optimal, many strings):** draw a table of frames per step, mark F or hit; apply the eviction rule exactly; use the verified answers above for the standard strings.
- **Replacements vs faults:** subtract the frames filled initially.
- **Virtual memory located on / besides RAM / swap space exists in:** hard disk.
- **What is a page fault, when does it occur:** the page-fault definition and 5 steps.
- **Define/explain virtual memory, why needed, working:** definition, why needed list, how it works.
- **Physical vs virtual memory, advantages/disadvantages:** comparison table plus the lists.
- **Thrashing (definition, how it occurs in demand paging, impact on CPU):** the cause/vicious-circle/effect paragraphs and the graph; give the remedies.
- **Paging and thrashing definitions:** paging (pages/frames) and thrashing.
- **Virtual memory and cache memory short note:** both parts above.

*Source (GfG): Virtual Memory in Operating System, Page Replacement Algorithms in Operating Systems, Belady's Anomaly in Page Replacement Algorithms, Techniques to handle Thrashing — https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/page-replacement-algorithms-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/beladys-anomaly-in-page-replacement-algorithms/, https://www.geeksforgeeks.org/operating-systems/techniques-to-handle-thrashing/. Cache note, EAT numeric example and the 15/12/9 counts: (not from GfG, computed by stepping through)*

**Previous MCQ questions:**
- **Which of the following page replacement algorithms suffers from Belady’s anomaly?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **What is the relationship between Paging and Virtual memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Applying the LRU page replacement to the reference string 1 2 4 5 2 1 2 4. The main memory can accommodate pages and it already has pages and 2. Pape I came in before page 2 How many page faults will court?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **Consider a virtual memory system where three pages are allocated for real memory. If the page replacement algorithm used is FIFO, how many page replacements take place for the access sequence: 1, 3, 2, 1, 4, 5, 2, 3, 4, 5?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
- **Virtual memory located on:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Memory management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **Swap space exists in ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*
- **A page fault occurs ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **What is Thrashing? How does it impact CPU performance and system efficiency?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 228]]*
- **Consider the following page reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Assuming a system with 3 page frames initially empty, calculate the number of page faults using the following page replacement algorithms: (i) FIFO (First-In, First-Out), (ii) LRU (Least Recently Used), and (iii) Optimal Page Replacement.** *[BSCCPL AME 21-08-2026 (BUET)]*
- **Explain the concept of thrashing in an operating system, describing how it occurs in a demand-paged virtual memory system and how it impacts CPU utilization and overall system performance.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1422 (ET: E-Zone)]*
- **a) Write about notes on i) Virtual memory, and ii) Cache memory.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
- **Consider a reference string 4,7,6,1,2,7,2 the number of frames in the memory is 3. Using page Replacement Algorithm (LRU), find the number of page fault.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 391 (ET: BUET)]*
- **Why virtual memory needed?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 477 (ET: N/A)]*
- **Consider page reference string 1, 3, 0, 3, 5, 6, 3 with 3 page frames. Find the number of page faults.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*
- **Difference between physical memory and virtual memory, also describe the advantages and disadvantages of virtual memory.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 553 (ET: BIBM)]*
- **(c) Define paging and trashing in the context of OS.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **What is page fault in computing systems? What does it occur?** *[BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*
- **Write short note on Virtual Memory and Cache memory.** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **(ii) Virtual Memory এর প্রয়োজনীয়তা কি ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*
- **A system uses 3 page frames for storing process pages in main memory. It uses the Least Recently Used (LRU) page replacement policy. Assume that all the page frames are initially empty. What is the total number of page faults that will occur while processing the page reference string given below? 4, 7, 6, 1, 7, 6, 1, 2, 7, 2.** *[BPDB Assistant Engineer (CSE) 2021 compact it 817 (ET: BUET)]*
- **Briefly explain the concept of ‘Thrashing’ in terms of OS.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 822 (ET: BUET)]*
- **(a) What do you mean by virtual memory?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*
- **A system uses 8 page frames to store process pages in main memory. It uses the minimum page replacement policy. Assume that all page frames are initially blank. 64 separate pages were inserted and then the pages were inserted in reverse order. How many pages will be miss?** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **(খ) Virtual Memory বলতে কী বোঝায়? এর কার্যপদ্ধতি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1093 (ET: N/A)]*

## Process Management & Process States (11, 14)

### What is a process?

A **process** is a program that is actually running — it has its own memory, its own set of resources, and moves through a well-defined sequence of states during its life.

- **Program** = passive file on disk (a recipe). **Process** = active execution of it (cooking).
- One program can create many processes (open Chrome twice = 2 processes of one program).
- To execute programs, the OS creates a number of **processes**, each one running a different program.

Memory layout of a process:

```
High address
+-----------+
|  Stack    |  local variables, function calls (grows down)
|    ...    |
|  Heap     |  dynamic memory (malloc/new) (grows up)
+-----------+
|  Data     |  global and static variables
|  Text     |  program code (instructions)
+-----------+
Low address
```

Steps in a process life (written: "write the steps of a process"):
1. Creation (by a user command, a system start, or another process calling fork).
2. Ready: waits in the ready queue.
3. Running: the scheduler gives it the CPU.
4. Waiting: needs I/O or an event.
5. Termination: finishes or is killed; the OS frees resources.

### The five process states

```
New         : the process is being created
Ready        : loaded into memory, waiting only for the CPU to become free
Running      : the CPU is currently executing this process's instructions
Waiting/Blocked : cannot continue -- waiting for an event (e.g. I/O to finish)
Terminated    : execution has completed, and the OS is cleaning it up
```
![Five-state process model: New admits to Ready, Ready dispatches to Running, Running times out back to Ready, Running releases to Exit, Running goes to Blocked on Event Wait, and Blocked returns to Ready when the Event Occurs](images/process-states-5.webp)

*Learn the **arrows**, not just the boxes — each one has a name and a cause. **New -> Ready (Admit):** the process is created and loaded into memory. **Ready -> Running (Dispatch):** the **short-term scheduler** picks it for the CPU. **Running -> Ready (Time-out):** its time quantum expired or a higher-priority process arrived — this arrow is **preemption**, and it is the one that does not exist in a non-preemptive system. **Running -> Blocked (Event Wait):** it asked for I/O and cannot continue. **Blocked -> Ready (Event Occurs):** the I/O finished — note it goes to **Ready, not straight to Running**, because it must still wait its turn. **Running -> Exit (Release):** it finished. The impossible transition, often asked as a trick: **Blocked can never go directly to Running**. (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*
"Sleep" and "Old" are **not** real process states — a common exam trap.

Transitions and triggers:

| Transition | Trigger |
|---|---|
| New -> Ready | Admitted: resources allocated, loaded in memory |
| Ready -> Running | Scheduler dispatch (gives the CPU) |
| Running -> Ready | Preemption: time quantum over, or higher priority arrives |
| Running -> Waiting | Process asks for I/O or waits for an event |
| Waiting -> Ready | I/O or event completes |
| Running -> Terminated | Finished (exit) or killed |

Important facts:
- A process that **needs I/O switches to the Waiting (Blocked) state**.
- Waiting -> Running is NOT allowed directly; it must go through Ready.
- New and Terminated occur only once per process.
- On a single CPU only **one** process is in Running; with **n CPUs** at most n are Running. The number in **Ready** is NOT limited by n; it depends on memory (the degree of multiprogramming).

Other models: two-state (Running / Not running); seven-state adds **Suspended Ready** and **Suspended Blocked** (process swapped out to disk).

Types by behaviour: **CPU-bound** (mostly computing) and **I/O-bound** (mostly waiting for I/O).

### Schedulers and queues

| Scheduler | Job | Speed |
|---|---|---|
| Long-term (job) | Picks which jobs enter memory; controls degree of multiprogramming | Slow |
| Short-term (CPU) | Picks the next ready process for the CPU | Very fast |
| Medium-term | Swaps processes out/in (suspend/resume) | Medium |

A common representation of process scheduling is a **queueing diagram**: job queue -> ready queue -> CPU -> (I/O queue -> back to ready queue).

```
Job queue --> Ready queue --> [ CPU ] --> exit
                  ^               |
                  |               v  I/O request
                  +------- I/O queue (device queue)
```

**Dispatcher** = gives the CPU to the process chosen by the short-term scheduler (context switch, switch to user mode, jump to the right instruction). **Dispatch latency** = time it takes.

### The Process Control Block (PCB)

A data structure the OS keeps **one per process**, holding everything needed to manage and later resume it. All PCBs together make up the **process table**, which maps each PID to its PCB.
```
Process ID (PID)         : unique identifier
Process state              : new/ready/running/waiting/terminated
Program Counter (PC)        : address of the NEXT instruction to execute
CPU registers                : saved register values
Memory management info        : page tables, base/limit registers
Scheduling information         : priority, scheduling queue pointers
Open file list, I/O status list
```
Also: parent PID, accounting information (CPU time used), user/group IDs.

- The PCB is exactly what a **context switch** saves and restores — switching processes means saving the running one's registers/PC into its PCB, then loading the next one's PCB values back into the CPU.
- "Four pieces of information in a PCB": PID, process state, program counter, CPU registers.

**Context switch with an example:** CPU runs P1. Timer interrupt fires. OS saves P1's PC and registers into PCB1, loads PCB2, and P2 runs. Later P1 resumes exactly where it stopped. The time spent switching is pure overhead.

### Process creation in UNIX: fork(), exec(), wait()

- **fork()** creates a new process (the child), a copy of the parent. It is the system call used to create a new process in Unix.
- Return value: **negative** = failed; **0** = you are the child; **positive** = you are the parent (value = child's PID).
- **exec()** replaces the current process image with a new program. **wait()** makes the parent wait until the child finishes.

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    pid_t p = fork();
    if (p < 0) {
        perror("fork failed");
    } else if (p == 0) {
        printf("Hello from Child!\n");
    } else {
        printf("Hello from Parent!\n");
    }
    return 0;
}
```
Line by line: `fork()` splits the program into two; `p == 0` only in the child; the parent gets the child's PID. Output order can vary: either "Parent" first or "Child" first.

**n fork calls in a row** create **2^n processes** in total, i.e. 2^n - 1 child processes. Example: `fork(); fork(); fork(); printf("hello");` prints hello **8 times**.

Parent and child do NOT share variables: if x = 1 before fork, the child changing x to 2 does not change the parent's x.

### Zombie and orphan processes

| Point | Zombie | Orphan |
|---|---|---|
| What | Child finished but its entry stays in the process table | Parent ended while the child still runs |
| Cause | Parent has not called wait() | Parent terminated first |
| Fixed by | Parent calls wait(); or init reaps it if the parent dies | Adopted by init (PID 1) |

In UNIX, processes that have finished execution but have not yet had their status collected are **zombies** (defunct).

**Daemon:** a background process with no controlling terminal, running continuously. The **printer daemon** (print spooler) runs in the background and sends queued print jobs to the printer.

### Process vs Thread — a frequent comparison

| Point | Process | Thread |
|---|---|---|
| Definition | An independent program in execution | The smallest unit of execution WITHIN a process |
| Memory | Its own separate address space | Shares its process's memory with sibling threads |
| Creation cost | Heavier (new memory space) | Lighter (reuses existing memory) |
| Communication | Needs inter-process communication (IPC) | Fast, via shared memory |
| Crash impact | Isolated — one crash doesn't affect others | A bad thread can crash the whole process |

Multi-threaded programs: can do several tasks in one process (UI thread, network thread), are more responsive and make use of multiple cores, but need synchronization and are harder to debug.

![Five-state process model: New admits to Ready, Ready dispatches to Running, Running times out back to Ready, Running releases to Exit, Running goes to Blocked on Event Wait, and Blocked returns to Ready when the Event Occurs](images/process-states-5.webp)

*The same five states, worth fixing in memory because almost every OS question touches them. A process is **Ready** when it has everything it needs **except the CPU**, and **Blocked (Waiting)** when it has the CPU available but is missing something else, usually I/O. That distinction is the whole point: **the Ready queue is for the scheduler, the blocked list is for devices**. The information the OS keeps for each process — its state, program counter, registers, memory limits and open files — lives in the **PCB (Process Control Block)**, and saving one PCB and loading another is exactly what a **context switch** does. Some systems add two more states, **Suspended Ready** and **Suspended Blocked**, when a process is swapped out of memory to disk, giving the seven-state model. (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*
A process spends its whole life moving between these states, and the PCB is simply the OS's running record of exactly where in that cycle each process currently is.

### Common exam traps & quick MCQ facts

- Five states: New, Ready, Running, Waiting (Blocked), Terminated. "Sleep", "Old", "Idle" = not states.
- Process doing I/O goes to Waiting/Blocked, then back to Ready (never directly to Running).
- Unix process creation call = **fork()**.
- fork returns 0 to the child, child PID to the parent.
- n forks = 2^n processes.
- PCB holds PID, state, PC, registers, memory info, scheduling info, open files.
- Zombie = finished, not yet reaped; orphan = parent died first.
- Ready-state processes with n CPUs: no fixed limit by n (only n can be running).
- Long-term scheduler controls degree of multiprogramming; short-term is fastest.
- Process = program in execution; thread = lightweight process.
- Context switch time is overhead.
- Daemon = background service process (printer spooler).
- Medium-term scheduler does swapping.

### How to answer the previous questions

- **What is a process / its steps / five states:** definition, lifecycle steps, five-state list with one-line meaning each.
- **Draw process state diagram (New, Ready, Wait, Run, Terminated):** use the diagram and transition table; label every arrow.
- **Explain a state's work (Bangla questions):** one line per state plus the transition trigger.
- **PCB definition and contents / four items:** PCB paragraph and list.
- **Context switch with example:** the P1/P2 example.
- **Process vs thread:** comparison table, 5 points.
- **MCQ: which is not a state / not a state in PCB:** pick sleep/old/idle-type option.
- **MCQ: process needs I/O switches to:** waiting/blocked.
- **MCQ: fork / zombie / daemon / max ready processes:** use the facts above.
- **MCQ: common representation of process scheduling:** queueing diagram.
- **MCQ: "main program in an OS is called":** the kernel (verify wording of options).

*Source (GfG): States of a Process in Operating Systems, Process Table and Process Control Block (PCB), Zombie and Orphan Processes in C, fork() System Call — https://www.geeksforgeeks.org/operating-systems/states-of-a-process-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/process-table-and-process-control-block-pcb/, https://www.geeksforgeeks.org/operating-systems/zombie-and-orphan-processes-in-c/, https://www.geeksforgeeks.org/operating-systems/fork-system-call/. Memory layout, dispatcher, daemon, queueing diagram: (not from GfG)*

**Previous MCQ questions:**
- **A process needs I/O operations, it switches to _____** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **In Unix operating system, which system call is used for creating a new process?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **Which one of the following statements is true with respect to Printer Daemon process?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*
- **Which is not the state of a process in an Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **A common representation of process scheduling is -** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **To execute a program, an OS creates a number of ________, each one for, running a different program.** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*
- **Multi-Threaded programs are-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **The main program in an operating system is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Which of the following is not the state of a process in process Control Block (PCB)?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*

**Previous Written questions:**
- **(b) What is process? Describe different states of a process.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **(c) Define context switch with proper example.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **(খ) Process কী? বিভিন্ন ধরনের Process state এর কাজ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*
- **Explain the process state.** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **(ক) Process কী? একটি Process এর বিভিন্ন ধাপগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **অথবা, (ক) Process Control Block (PCB) কী? এটি একটি Process সংক্রান্ত যে যে তথ্য রাখে সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*
- **Write down the name of four information stored in PCB (Process Control Block).** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*
- **Operating System এর Process state diagram অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **(i) Operating System এর Process State Transition Diagram আঁকুন ও ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*
- **Operating System এর ক্ষেত্রে নিম্নোক্ত Process State গুলো ব্যবহার করে State Diagram অংকন করুন। [New, ready, Wait, Run, Terminated]** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040 (ET: DPI)]*
- **(c) What are the difference between process and threads?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*
- **(b) What are the difference between process and thread?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **(b) What is process? Describe different states of a process.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72-73]]*
- **What are the five states of a process in an operating system?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

## Memory Management & Paging (3, 17)

### What is memory management?

**Memory management** is how the OS allocates, tracks and protects the RAM shared among many running processes.

Goals: let many processes live in RAM together (multiprogramming), protect one process from another, use RAM efficiently, and let programs run even if bigger than RAM (virtual memory).

Memory hierarchy (written: draw and explain):

```
        fastest, smallest, costliest
              [ Registers ]        inside CPU
              [ Cache (L1/L2/L3) ]
              [ Main memory RAM ]
              [ Secondary: SSD / HDD ]
              [ Tertiary: tape, optical ]
        slowest, largest, cheapest
```
Going down: capacity increases, cost per byte drops, speed drops.

Address types: **logical (virtual) address** is generated by the CPU; **physical address** is the real RAM location; the **MMU** (Memory Management Unit) converts one into the other.

### Allocation techniques

| Technique | Idea | Problem |
|---|---|---|
| Single contiguous | OS + one user process | No multiprogramming |
| Fixed partitions | RAM split into fixed-size parts | Internal fragmentation |
| Variable partitions | Partition created to fit each process | External fragmentation |
| Paging | Fixed-size pages in any free frames (non-contiguous) | Internal fragmentation (last page) |
| Segmentation | Variable-size logical segments (non-contiguous) | External fragmentation |
| Segmentation with paging | Segments divided into pages | More complex |

#### Placement algorithms for contiguous allocation

| Algorithm | Rule |
|---|---|
| First fit | First hole big enough |
| Best fit | Smallest hole that fits (least leftover) |
| Worst fit | Largest hole (biggest leftover) |
| Next fit | First fit, but start searching from the last allocation point |

**Worked example (Janata Bank question):** Jobs: J1 = 90k, J2 = 20k, J3 = 50k, J4 = 200k. Blocks: B1 = 50k, B2 = 100k, B3 = 90k, B4 = 200k, B5 = 50k.

| Job | First fit | Best fit | Worst fit |
|---|---|---|---|
| J1 90k | B2 (10k left) | B3 (0 left) | B4 (110k left) |
| J2 20k | B1 (30k left) | B1 (30k left) | B4 (90k left) |
| J3 50k | B3 (40k left) | B5 (0 left) | B2 (50k left) |
| J4 200k | B4 (0 left) | B4 (0 left) | **cannot be placed** (largest free hole is 90k) |

Result: first fit and best fit place all 4 jobs; worst fit fails for J4. Best fit leaves the least wasted space here.

### Fragmentation

```
Internal fragmentation  : wasted space INSIDE an allocated block (e.g. a
                           process needs 1.2 pages but is given 2 whole ones
                           — 0.8 of a page is wasted but unusable by anyone else)
External fragmentation   : wasted space BETWEEN allocated blocks — free
                           memory exists in total, but it's too scattered/
                           small in any one piece to satisfy a new request
```

| Point | Internal | External |
|---|---|---|
| Where | Inside an allocated block | Between blocks |
| Cause | Fixed-size blocks / paging | Variable-size blocks / segmentation |
| Cure | Smaller pages, variable partitions | **Compaction**, paging |
| Example | 10 KB process in a 12 KB partition wastes 2 KB | Holes 5K+6K+4K free, but a 10K process cannot fit |

### Paging

Divides a process's **logical (virtual) address space** into fixed-size **pages**, and physical RAM into equal-sized **frames**. A **page table** maps each page to whichever frame currently holds it. Page size = frame size.
```
Logical address = Page Number + Offset

Number of pages = logical address space / page size
Offset bits      = log2(page size)
Page number bits = total address bits - offset bits
```

Steps of address translation:
1. CPU produces logical address (p, d).
2. Use p as an index in the page table -> frame number f (check the valid bit).
3. Physical address = (f, d): the offset d stays the same.
4. If the page is not in memory -> page fault (load it from disk).

![Paging in an operating system: the logical address generated by the CPU is split into a page number and an offset; the page number indexes the page table to find the frame number, which is combined with the offset to form the physical address in main memory](images/paging-working.webp)

*Follow the address through the picture. The CPU produces a **logical address** which is split in two: the **page number (p)** and the **offset (d)**. The page number is used as an **index into the page table**, which returns the **frame number (f)**. The physical address is then simply **frame number + the same offset**, because **pages and frames are the same size**, so the offset never changes. Two consequences worth remembering: paging removes **external fragmentation** entirely (any free frame will do, pages need not be contiguous) but creates **internal fragmentation** in the last page of each process. The cost is that **every memory access now needs two** — one to read the page table, one for the data — which is why a cache called the **TLB (Translation Lookaside Buffer)** exists. (Diagram: GeeksforGeeks, "Paging in Operating System".)*
The page table's whole job is this one lookup — translating the page number a process thinks it's using into the real frame number where that data actually lives in RAM.

**Page table** (one per process): one entry per page; each entry has the frame number plus control bits (valid/invalid, protection, dirty, reference). Example: page 0 -> frame 5, page 1 -> frame 2, page 2 -> frame 7. Page table is kept in main memory; the **TLB** (Translation Lookaside Buffer) is a small fast cache of recent page-table entries. Without TLB every access takes 2 memory reads (page table + data): EAT = m + m = 2m.

TLB effective access time: EAT = h x (t + m) + (1 - h) x (t + 2m) where h = hit ratio, t = TLB time, m = memory time.

The OS also keeps a **frame table** that records how many frames exist, which are allocated and which are free (answer to "to keep track of how many frames have been allocated, how many are there, and how many are available").

Logical memory is broken into blocks of the same size called **pages** (physical memory into **frames**).

**Demand paging:** load a page only when it is needed (first reference causes a page fault). Saves memory and I/O; pure demand paging starts with no pages in memory.

### Worked examples (calculation styles)

#### Example 1: 16-bit logical address, page size 1 KB
```
16-bit logical address, page size 1 KB (2^10 bytes)

Logical address space = 2^16 bytes
Number of pages = 2^16 / 2^10 = 2^6 = 64 pages

Offset bits      = log2(2^10) = 10 bits
Page number bits = 16 - 10 = 6 bits     (check: 2^6 = 64 pages, matches)
```

#### Example 2: 512 pages, 2 KB page size, 128 frames
- Offset bits = log2(2 KB) = log2(2^11) = 11.
- Logical address bits = log2(512) + 11 = 9 + 11 = **20 bits** (logical space = 1 MB).
- Physical address bits = log2(128) + 11 = 7 + 11 = **18 bits** (physical memory = 256 KB).
- Page table has 512 entries; each entry needs at least 7 bits for the frame number.

#### Example 3: total pages for 32-bit address space, 4 KB pages
Page size 4 KB = 2^12. Pages = 2^32 / 2^12 = 2^20 = **1,048,576 pages**. Offset = 12 bits, page number = 20 bits.

#### Example 4: TLB tag size
32-bit virtual address, 4 KB pages, TLB with 128 entries, 4-way set associative.
- Offset = 12 bits -> virtual page number = 32 - 12 = 20 bits.
- Number of sets = 128 / 4 = 32 = 2^5 -> index = 5 bits.
- Tag = 20 - 5 = **15 bits**.

#### Example 5: effective access time with page table in memory
m = 100 ns. Without TLB: 100 + 100 = 200 ns. With TLB (t = 10 ns), hit ratio 90%: EAT = 0.9 x (10+100) + 0.1 x (10+200) = 99 + 21 = **120 ns**.

**Why page sizes are always a power of 2:** an address then splits into page number and offset just by slicing bits (high bits = page, low bits = offset), with no division or modulus; hardware stays simple and fast, and the page count is exact.

### Segmentation

Divides a program into **variable-size, logical** chunks — code, data, stack, each matching a natural unit of the program — rather than fixed-size pages.

- Logical address = (segment number s, offset d).
- **Segment table** entry = **base** (start address) + **limit** (size). Physical address = base + offset, but only if offset < limit; otherwise a **segmentation fault / trap**.
- Advantages: matches the programmer's view, no internal fragmentation, easy sharing/protection per segment.
- Disadvantages: external fragmentation, variable-size management, harder than paging.

| Point | Paging | Segmentation |
|---|---|---|
| Block size | Fixed | Variable |
| Decided by | Hardware (fixed size) | The programmer/compiler (logical units) |
| Matches program structure | No | Yes |
| Fragmentation | Internal (wasted space inside the last page) | External (gaps between segments) |
| Address form | Page number + offset | Segment number + offset |
| Table | Page table | Segment table (base + limit) |
| Visible to user | No | Yes |
| Speed | Faster | Slower |

### Swapping

Moving an entire process **out** of main memory to disk (and back in later) to free up RAM for other processes — a coarser-grained relative of paging.

- Swap out: a low-priority or blocked process goes to the **backing store**; swap in: it is brought back when needed.
- Done by the **swapper** (the medium-term scheduler). Used when RAM is full, to raise the degree of multiprogramming, and in priority scheduling (roll out lower priority, roll in higher).
- Cost: disk transfer is slow.

Difference swapping vs paging: swapping moves a whole process; paging moves individual pages.

### Common exam traps & quick MCQ facts

- Pages = logical blocks; frames = physical blocks; same size.
- Paging: internal fragmentation only. Segmentation: external fragmentation only (classic answer).
- Compaction removes external fragmentation.
- Best fit = smallest sufficient hole; worst fit = largest hole.
- Page size is a power of 2 (cheap bit-slicing).
- Offset bits = log2(page size); page-number bits = address bits - offset bits.
- Number of pages = logical address space / page size.
- Segment table has base and limit; page table has frame numbers.
- TLB = cache for page-table entries; reduces the 2-access penalty.
- Frame table tracks which frames are free/allocated.
- The swapper swaps processes in and out.
- Demand paging = lazy loading of pages.
- Logical (CPU) address vs physical (RAM) address; MMU converts.

### How to answer the previous questions

- **Page/address calculation (16-bit, 1 KB; 512 pages 2 KB 128 frames; 32-bit with 4 KB; CS specification questions):** write the formulas, compute offset bits, page-number bits, number of pages/frames, as in Examples 1-3. For a TLB tag question follow Example 4.
- **Paging vs segmentation:** the comparison table (6-8 rows).
- **Swapping + internal vs external fragmentation:** swapping section, fragmentation table with one numerical example each.
- **Memory hierarchy with diagram:** the hierarchy diagram plus the speed/cost trend.
- **Demand paging:** definition above plus page-fault idea.
- **First/best/worst fit job allocation (Janata Bank):** use the table above and state which fits best.
- **Page table with example:** the page 0 -> frame 5 example and the translation steps.
- **Why page sizes are powers of 2:** bit slicing answer.
- **"The ____ swaps process in and out":** swapper.
- **Frames allocated/available tracking:** frame table.

*Source (GfG): Paging in Operating Systems, Memory Management in Operating System, Segmentation in Operating System, Paging vs. Segmentation — https://www.geeksforgeeks.org/operating-systems/paging-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/memory-management-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/segmentation-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/difference-between-paging-and-segmentation/. Memory hierarchy sketch, TLB EAT formula and numeric examples: (not from GfG)*

**Previous MCQ questions:**
- **To keep track of how many frames have been allocated, how many are there, and how many are available, operating system maintain a—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Logical Memory is broken into blocks of the same size called-** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*

**Previous Written questions:**
- **A system uses 16 bit logical address and a page size of 1 KB.**
- **Consider a logical address space of 512 pages, each of 2-KB page size, mapped onto a physical memory containing 128 frames.**
- **(a) Consider a computer system with the following specifications:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*
- **Compare “Paging” and “Segmentation” memory management technique?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **The __________ swaps process in and out of the memory.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Difference between Paging and Segmentation.** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*
- **(ক) Swapping কী? Internal এবং External Fragmentation এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*
- **Find out total number of pages, when page size 4KB and address space 32 bit.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 588 (ET: BUET)]*
- **(ক) Paging এবং Segmentation এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 609 (ET: N/A)]*
- **(খ) Operating System-এর Memory hierarchy সচিত্র বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 611 (ET: N/A)]*
- **(খ) Internal এবং External fragmentation এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **(a) What is demand paging?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*
- **In the given example, let us assume the jobs and the memory requirements as the following: Job1=90k, Job2=20k, Job3=50k, Job4=200k. Let the free pace memory allocation blocks are: Block1=50k, Block2=100k, Block3=90k, Block4=200k, Block5=50k.** *[Janata Bank Assistant System Administrator 2021 compact it 939-940 (ET: N/A)]*
- **(ক) অপারেটিং সিস্টেম এর ক্ষেত্রে Swapping কী? কোন ক্ষেত্রে এটি ব্যবহৃত হয় লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*
- **(a) What do you mean by page table for memory management? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1129 (ET: N/A)]*
- **Why page are sizes always powers of 2?** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **(a) Consider a computer system with the following specifications: 2+2=4** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72]]*

## Concurrency, Threads & Multithreading (0, 12)

### What is a thread?

A **thread** is the smallest unit of execution *within* a process — several threads inside one process share that process's memory and resources, unlike separate processes which each get their own. Threads are also called **lightweight processes**.

- Analogy: a process is a kitchen; threads are several cooks working in the same kitchen, sharing the same fridge and tools.
- What each thread owns privately: **thread ID (TID)**, program counter, register set, **stack**.
- What threads of the same process share: code, data (global variables), heap, open files, signals.

```
 Process
 +----------------------------------------------+
 | Code | Data | Heap | Open files  (SHARED)     |
 +----------------------------------------------+
 | Thread 1        | Thread 2        | Thread 3   |
 | PC, regs, stack | PC, regs, stack | PC,regs,stk |
 +----------------------------------------------+
```

**Multithreading** = a technique where one process is divided into several threads that run concurrently. A **multithreading system** is an OS or program that supports many threads per process.

### Multithreading vs Multitasking vs Multiprocessing

```
Multithreading   : ONE process runs several threads, sharing its memory,
                    to do multiple things "at once" within that one program
Multitasking      : the OS switches between several SEPARATE programs fast
                    enough that they all appear to run simultaneously
Multiprocessing    : more than one PHYSICAL CPU/core genuinely runs tasks
                    in parallel
```

| Point | Multithreading | Multitasking |
|---|---|---|
| Unit | Threads of one process | Separate processes/programs |
| Memory | Shared | Separate address spaces |
| Switching cost | Low | Higher |
| Communication | Shared memory (fast) | IPC (slow) |
| Example | Browser: one thread renders, one downloads | Listening to music while using Word |

Example (VLC player): one thread shows the user interface, one decodes/plays the media, one manages the playlist, all in one process.

### Why multithreading is used (benefits / advantages over processes)

```
Faster communication   : threads share memory directly, so no slow
                          inter-process communication (IPC) is needed
Responsiveness           : one thread can keep the UI responsive while
                          another does heavy work in the background
Resource sharing          : lighter than spawning a whole new process --
                          cheaper to create and destroy
Better CPU utilisation      : one thread can run while another waits on I/O
```

More benefits: **economy** (creating and switching threads costs much less than processes), **scalability** (threads can run on different cores of a multiprocessor), **simpler program structure** for servers (one thread per client request).

Real-world uses: web servers handling many clients, banking and payment transactions, mobile recharge systems, games, word processors (typing, spell-check and auto-save at the same time). Multi-threaded processing and distributed computing are essential for modern software because hardware now has many cores and applications serve thousands of users at once.

Disadvantages: race conditions, deadlocks, harder debugging and testing, one faulty thread can crash the whole process.

### The thread life cycle

```
New -> Runnable -> Running -> (Blocked/Waiting) -> Terminated (Dead)
```
Similar in shape to the process life cycle, but all within one process's boundary.

| State | Meaning |
|---|---|
| New | Thread object created, not started |
| Runnable (Ready) | Started; waiting for the CPU |
| Running | Scheduler gave it the CPU |
| Blocked / Waiting | Waiting for I/O, a lock, or another thread |
| Terminated (Dead) | Finished run() or killed |

![Process state diagram: New is admitted to Ready, which dispatches to Running and returns on timeout; Running releases to Exit or waits on an event to Blocked; Ready and Blocked can each be suspended out to secondary memory and activated back](images/process-states-gfg.webp)

*The life of a process. **New → Ready** (admitted), **Ready → Running** (the **dispatcher** hands over the CPU), **Running → Ready** on a **timeout** — its quantum expired, which is preemption — **Running → Blocked** when it **waits for I/O or a lock**, **Blocked → Ready** when that event completes, and **Running → Exit** when it finishes.

**The distinction always asked is Ready vs Blocked:** a **Ready** process wants only the **CPU** and could run this instant; a **Blocked** process **could not run even if the CPU were free**, because it is waiting for something else. That is exactly why **Blocked never goes straight to Running** — it must pass through Ready.

The two states in the pink region, **Suspended Ready** and **Suspended Blocked**, live in **secondary memory**, swapped out by the **medium-term scheduler** when RAM runs short. That gives the three schedulers: **long-term** (admits jobs, setting the degree of multiprogramming), **medium-term** (swapping) and **short-term** (picks who runs next, and runs most often).

The OS tracks each process in its **PCB (Process Control Block)** — process ID, state, program counter, registers, memory limits, open files — and a **context switch** is precisely saving one PCB and loading another, which is **pure overhead doing no useful work**. (Diagram: GeeksforGeeks, "States of a Process".)*

### User-level vs kernel-level threads

| Point | User-level thread (ULT) | Kernel-level thread (KLT) |
|---|---|---|
| Managed by | User-level thread library | Operating system kernel |
| Creation / switching | Faster (no kernel mode switch) | Slower |
| Kernel awareness | OS sees one process | OS sees each thread |
| Blocking system call | Blocks the **whole process** | Only that thread blocks |
| Multi-CPU parallelism | No | Yes |
| Portability | Easy | OS-specific |

### Multithreading models (mapping user threads to kernel threads)

| Model | Mapping | Good | Bad |
|---|---|---|---|
| Many-to-One | Many user threads -> 1 kernel thread | Efficient, managed in user space | One blocking call blocks all; no multi-core use |
| One-to-One | Each user thread -> 1 kernel thread | True parallelism, no blocking of others; most common (Linux, Windows) | Many kernel threads = overhead |
| Many-to-Many | Many user threads -> equal or fewer kernel threads | Flexible, blocking does not stop all | Complex to implement |

### Synchronization problems (the main risk)

Because threads **share memory**, two threads changing the same data at the same time can corrupt it — this is exactly why multithreaded programs are more prone to **race conditions and deadlocks** than single-threaded ones.

Tools: mutex, semaphore, monitor, lock. (See the Process Synchronization topic.)

Small race-condition example: balance = 100. Thread A reads 100 and adds 50; thread B reads 100 and subtracts 30. If both write back, final value is 150 or 70 instead of the correct 120.

### Thread cancellation and target thread

- **Thread cancellation** = terminating a thread before it finishes its work. The thread to be cancelled is the **target thread**.
- **Asynchronous cancellation:** another thread kills the target immediately. Risky: the target may hold resources/locks.
- **Deferred cancellation:** the target checks a flag at safe **cancellation points** and ends itself voluntarily. Safer.
- Example: several threads search a database; when one finds the answer, the others are cancelled. Pressing "Stop" in a browser cancels the page-loading threads.

### Process vs Thread, revisited

| Point | Process | Thread |
|---|---|---|
| Definition | Program in execution | Part of a process |
| Memory | Separate address space | Shared with sibling threads |
| Creation | Heavier, slower (system call) | Lightweight, fast (library/API) |
| Communication | IPC (slow) | Shared memory (fast) |
| Isolation | Strong — one crash doesn't affect others | Weak — a bad thread can crash the whole process |
| Context switch cost | Higher | Lower |
| Control block | PCB | TCB (thread control block) |
| Id | PID | TID |

![A single-threaded process with one set of code, data, files, registers and stack, beside a multithreaded process where code, data and files are shared but each thread has its own registers and stack](images/threads-process-gfg.png)

*The picture settles the whole topic: in a multithreaded process the threads **share the code, data and open files**, but **each keeps its own registers and its own stack**.

| Shared between threads | Private to each thread |
|---|---|
| **code, data (heap), open files**, signals | **stack, registers, program counter**, thread ID |

**Why the stack must be private:** each thread runs its own call chain with its own local variables, so a shared stack would be meaningless. **Why sharing the data is both the advantage and the danger:** communication between threads is as cheap as reading a variable — far cheaper than inter-process communication — but two threads writing the same variable at once produces a **race condition**, which is why mutexes, semaphores and `synchronized` exist.

| | **Process** | **Thread** |
|---|---|---|
| Memory | **its own address space** | **shares the process space** |
| Creation cost | **heavy** | **light** |
| Communication | IPC — pipes, shared memory, message queues | just shared variables |
| Isolation | one crash cannot touch another | **one bad thread can crash the whole process** |

**User-level threads** are managed by a library and switch fast, but **one blocking call blocks every thread in the process**; **kernel-level threads** are scheduled by the OS, so they can genuinely run **in parallel on different cores**. (Diagram: GeeksforGeeks, "Thread in Operating System".)*
All three threads live inside the same process and can see the same data directly — which is exactly what makes multithreading both fast and risky at the same time.

### RAID levels (asked together with thread cancellation)

**RAID** = Redundant Array of Independent Disks: several disks combined for speed and/or fault tolerance.

| Level | Technique | Min disks | Usable capacity (N disks) | Fault tolerance |
|---|---|---|---|---|
| RAID 0 | Striping | 2 | N x B (all) | None |
| RAID 1 | Mirroring | 2 | B (half) | 1 disk |
| RAID 5 | Striping + distributed parity | 3 | (N-1) x B | 1 disk |
| RAID 6 | Striping + double parity | 4 | (N-2) x B | 2 disks |
| RAID 10 (1+0) | Mirror then stripe | 4 | N/2 x B | 1 per mirror pair |

Other levels: RAID 2 (bit-level, Hamming code), RAID 3 (byte-level, dedicated parity), RAID 4 (block-level, dedicated parity disk).

### Reading code-output questions

A "what is the output" question with threads or fork: (1) find where the new thread/process starts; (2) remember each fork/thread has its own copy of local variables (fork) or shares globals (threads); (3) with n forks there are 2^n processes; (4) output order of concurrent threads can vary unless join/wait is used. Always state that order is not guaranteed unless synchronized.

### Common exam traps & quick MCQ facts

- Thread = lightweight process; smallest unit of CPU scheduling.
- Threads share code, data, heap, files; they do NOT share stack, registers, PC.
- Thread creation/switching is faster than process.
- A blocking call in a user-level thread (many-to-one) blocks the whole process.
- Most OSes today use one-to-one.
- Thread states: new, runnable, running, blocked/waiting, terminated.
- Multithreading = within one process; multitasking = between processes; multiprocessing = multiple CPUs.
- Main hazard: race condition and deadlock.
- Target thread = thread to be cancelled; deferred cancellation is safer.
- RAID 0 has no redundancy; RAID 1 mirrors; RAID 5 needs 3 disks and survives 1 failure.
- Java threads are managed by the JVM even if the OS does not know them (not from GfG detail: the JVM may map them to OS threads).

### How to answer the previous questions

- **What is a thread / definition (Bangla too):** definition, what is shared, what is private.
- **What is multithreading / system; why used; benefits and advantages over processes:** definition + benefits list + real-world uses.
- **Thread life cycle:** states table and diagram.
- **Multithreading vs multitasking:** the comparison table with an example.
- **Thread vs process:** the comparison table (6-8 rows).
- **Thread cancellation, target thread:** the cancellation section; asynchronous vs deferred.
- **RAID levels:** the RAID table.
- **"Multi-threaded processing and distributed computing are essential":** (a statement-type question) explain why: many cores, responsive apps, large-scale servers, plus risks (synchronization).
- **Output of code:** follow the code-reading steps; state the possible output orders.

*Source (GfG): Multithreading in Operating Systems, Process vs Thread, User Level vs Kernel Level Threads, Threading Issues, RAID — https://www.geeksforgeeks.org/operating-systems/multithreading-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/difference-between-process-and-thread/, https://www.geeksforgeeks.org/operating-systems/difference-between-user-level-thread-and-kernel-level-thread/, https://www.geeksforgeeks.org/operating-systems/threading-issues/, https://www.geeksforgeeks.org/dbms/raid-redundant-arrays-of-independent-disks/. Race-condition numbers, code-reading tips: (not from GfG)*

**Previous Written questions:**
- **Multi-threaded processing and distributed computing have become essential.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **What is Multithreading programming? Why Multithreading used in programming?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 296 (ET: BIBM)]*
- **What is Multithreading System?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*
- **What is the output of the following code?** *[BAERA Assistant Engineer (CSE) 2023 compact it 574 (ET: BUET)]*
- **অথবা, (ক) Thread এর সংজ্ঞা দিন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **Write down the thread life cycle.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **What is Multi-threading and multi-tasking? Difference between Multi-threading and Multi-tasking?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*
- **(c) What is thread? Give some benefits of multi-threaded programming.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 889-890 (ET: N/A)]*
- **(d) Differentiate between thread and process.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891 (ET: N/A)]*
- **What is multitasking and multithreading? What are the advantage threads over process?** *[Bangladesh Competition Commission Programmer 2019 compact it 1060 (ET: DU)]*
- **Define thread cancellation, target thread. Enumerate the different RAID level.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1106-1107 (ET: AUST)]*
- **Why is multithreading used in programming? Explain the advantages of using multithreads in software development.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 354]]*

## File Systems & Disk Management (4, 7)

A **file system** decides how data is named, stored, organised and retrieved on a storage device. Think of a library: books (files) sit on shelves (disk blocks), and a catalogue (the file system metadata) tells you where each book is.

### Basic ideas

- **File** = a named collection of related data stored on secondary storage.
- **Directory (folder)** = a special file that lists other files and their locations.
- **Block** = the smallest unit the OS reads/writes on disk (for example 4 KB). A file always takes a whole number of blocks.
- **File attributes**: name, type, location, size, protection (permissions), time/date, owner.
- **Common file operations**: create, open, read, write, seek (reposition), delete, truncate, close.

### File access methods

| Method | How it works | Example |
|---|---|---|
| Sequential access | Read records in order from the start, like a tape | Text file, log file |
| Direct / Random access | Jump straight to any record using its number/key/index | Database, airline reservation |
| Indexed access | An index maps a key to the record location, then direct access | Large database files |

```
Direct (Random) access processing:
  program asks: read record n
  OS computes:  block = start + (n x record size) / block size
  disk head jumps straight to that block  -> no need to read records 1..n-1
  (Sequential access would have to read all earlier records first.)
```

### The inode (Unix/Linux)

An **inode** (Index Node) is the metadata record of a file on Unix/Linux file systems (ext2, ext3, ext4). It stores everything about a file **except its name and its content**.

- Stored in the inode: owner (UID/GID), permissions, file type, size, timestamps (modified, accessed, inode-changed), number of hard links, and **pointers to data blocks**.
- The **file name** lives in the directory entry, which maps *name -> inode number*.
- Inodes are made when the file system is created. The number of inodes = maximum number of files + directories. About 1% of the disk is usually reserved for inodes.
- The **superblock** records the file system layout: number of inodes, free inodes, free blocks.
- The disk is split into: boot block, superblock, inode table, data blocks.

```
inode  ->  owner, permissions, size, timestamps, link count
       ->  direct block pointers (typically 10-12, straight to data)
       ->  single indirect pointer (to a block FULL of data-block addresses)
       ->  double indirect pointer (to a block of single-indirect blocks)
       ->  triple indirect pointer (for extremely large files)
```

Why this design? Small files (most files) need only direct pointers = very fast. Huge files are still possible through indirect levels.

Useful commands: `ls -i` (show inode numbers), `stat file` (show inode details), `df -i` (inode usage). A disk can be "full" even with free space if it runs out of inodes.

### Maximum file size with inode pointers (formula)

```
Pointers per block        = block size / address size
Max file size = (D x B) + (P x B) + (P x P x B) + (P x P x P x B)
  D = number of direct pointers, B = block size,
  P = pointers per block (only include the levels the system has)
```

**Worked example 1 (BAUST style):** block = 128 B, address = 8 B, 8 direct + 1 single indirect + 1 double indirect.
- P = 128 / 8 = 16 pointers per block
- Direct: 8 x 128 = 1,024 B
- Single indirect: 16 x 128 = 2,048 B
- Double indirect: 16 x 16 x 128 = 32,768 B
- Total = 1,024 + 2,048 + 32,768 = **35,840 B (35 KB)**
- The "300 GB" disk size is only a distraction; it limits the disk, not this formula (also note 35 KB is far less than 300 GB, so the pointer scheme is the limit).

**Worked example 2:** block 1 KB, address 4 B, 12 direct + 1 single + 1 double + 1 triple.
- P = 1024/4 = 256
- 12 KB + 256 KB + 256x256 KB (64 MB) + 256x256x256 KB (16 GB)
- Total ~ 16 GB + 64 MB + 268 KB.

### File allocation methods

```
Contiguous : a file occupies a single unbroken RUN of blocks (b, b+1 ... b+n-1)
             directory stores start block + length
Linked     : each block holds a POINTER to the next block of the same file
             directory stores first (and last) block; last pointer = -1 (null)
Indexed    : a separate INDEX BLOCK lists all data blocks of a file
             directory stores the address of the index block
```

| Point | Contiguous | Linked | Indexed |
|---|---|---|---|
| Sequential access | Fast | Good | Good |
| Random access | Fast | Slow (walk the chain) | Fast |
| External fragmentation | Yes (also internal) | None | None |
| Growing a file | Hard | Easy | Easy |
| Extra overhead | Little | Pointer in every block | Index block per file |
| Weak point | Needs a big free run | Pointer loss = data loss | Wastes a block for tiny files |

Large files with indexing: **linked scheme** (index blocks chained), **multilevel index** (index of indexes), **combined scheme** (the inode: direct + indirect pointers). The combined scheme is used by ext2/ext3/ext4.

### NTFS vs FAT32 (and exFAT)

| Point | FAT32 | NTFS | exFAT |
|---|---|---|---|
| Full form | File Allocation Table 32 | New Technology File System | Extended FAT |
| Max file size | 4 GB | up to 16 TB (practically very large) | Very large (16 EB) |
| Journaling | No | Yes (crash recovery) | No |
| Security (permissions, EFS encryption) | No | Yes | Limited |
| Compression, quota | No | Yes | No |
| Compatibility | Very wide (Windows, Mac, Linux, cameras, USB) | Windows (read-only on older Mac) | Wide, modern |
| Typical use | Small USB drives | Windows system drive | Large USB/SD cards |

- NTFS keeps a **Master File Table (MFT)**; the "My Documents" folder lives on the system drive, normally **C:** (under C:\Users\<name>\Documents).

### Windows drive-letter assignment (MCQ favourite)

Order Windows uses: (1) the **active primary partition of the first disk** gets C:, (2) then the **primary partition of each further disk**, (3) then **logical drives in extended partitions**, disk by disk, (4) then optical/removable drives.
- Example: two IDE drives, each with a primary + an extended partition. First drive primary = C:, **second drive primary = D:**, first drive logical = E:, second drive logical = F:.

### Disk I/O utilisation (worked example)

```
Utilisation = (requests per second) x (service time per request)
Average 50 I/O requests/s, 10 ms (= 0.010 s) each
Utilisation = 50 x 0.010 = 0.5 = 50%
```
Another: 80 requests/s at 5 ms -> 80 x 0.005 = 0.4 = 40%. If the result is more than 100%, the disk is overloaded.

### Common file extensions

| Extension | Meaning |
|---|---|
| .bak | Backup copy of another file (also .bk, .old) |
| .ini | Initialization / configuration settings file |
| .tmp | Temporary file |
| .sys | System / driver file |
| .dll | Dynamic Link Library |
| .exe, .com | Executable program |
| .bat | Batch script |
| .txt, .doc/.docx, .pdf | Text, Word, PDF documents |
| .jpg, .png, .gif | Images |
| .mp3, .mp4 | Audio, video |
| .zip, .rar | Compressed archives |

![Inode structure diagram: a block containing Attributes, then a set of Direct Block pointers, then a Single Indirect pointer leading to a block of pointers, a Double Indirect pointer leading to two levels of pointer blocks, and a Triple Indirect pointer leading to three levels](images/inode-structure.webp)

*An **inode holds everything about a file except its name** — the name lives in the directory, which simply maps a name to an inode number. That is why **hard links work**: several names can point at the same inode. The **Attributes** area holds size, owner, permissions, timestamps and link count. The rest is the clever part: a few **direct block pointers** give instant access to small files, while the **single, double and triple indirect** pointers chain through extra blocks of pointers so that very large files are still addressable. The design is deliberately **asymmetric — small files cost one lookup, huge files cost a few more**, which is the right trade-off because most files are small. Note what is *not* in the inode: **the filename, and the file's data itself**. (Diagram: GeeksforGeeks, "Inode in Operating System".)*
The inode never stores the file's content or its name — only the metadata and the map of where the content sits on disk.

### Unix file system types (for the "types" question)

- **ext2**: classic Linux, no journal. **ext3**: ext2 + journaling. **ext4**: current default, big files, extents.
- **XFS, Btrfs, ZFS, JFS, ReiserFS**: other journaling/advanced types.
- **swap**: space used as virtual memory. **tmpfs / procfs / sysfs**: virtual file systems in memory.
- **NFS**: network file system. **FAT/NTFS/exFAT** can also be mounted on Linux.
- Unix file *types* (first letter of `ls -l`): `-` regular, `d` directory, `l` symbolic link, `c` character device, `b` block device, `s` socket, `p` pipe.

### Common exam traps & quick MCQ facts

- NTFS = **New Technology File System**; FAT32 max file size = **4 GB**.
- Inode stores metadata and pointers, **not the file name** and not the data.
- About **1%** of disk is reserved for inodes; typical direct pointers = 10-12.
- Contiguous allocation = fast random access but external fragmentation; linked = no random access; indexed = random access + no external fragmentation.
- Hard link shares an inode; a soft (symbolic) link has its own inode.
- Journaling = log changes before commit, for crash recovery (NTFS, ext3/4).
- Second drive's primary partition gets **D:** (if first drive has C:).
- `.bak` = backup file; `.ini` = initialization/configuration file.
- "Which is not true" questions: check whether the statement gives FAT32 journaling, or says inode holds the name — both false.
- My Documents is on the system drive (usually C:).
- File system disk full can mean **out of inodes**, not out of space.

### How to answer the previous questions

- **Drive letter of primary partition of second drive**: explain the assignment order; answer D:.
- **"Which is not a true statement"**: eliminate options using the facts above (FAT32 vs NTFS, inode contents, allocation methods).
- **Extension of a backup file / INI file**: .bak (or .bk); INI = initialization/configuration settings.
- **NTFS stands for**: New Technology File System; add 2-3 features (journaling, permissions, encryption, large files).
- **Unix file system types**: list ext2/ext3/ext4, XFS, Btrfs, JFS, swap, NFS and virtual file systems with one line each; mention file types too.
- **My Document drive + NTFS**: C: (system drive); define NTFS and its features.
- **Maximum file size with direct/indirect pointers**: use the formula; P = block size / address size; sum the levels (answer 35,840 B).
- **Direct/Random access with diagram**: define, show the "jump to record n" diagram, compare with sequential, give database example.
- **Disk utilisation**: requests/s x service time = 50 x 0.01 = 50%.
- **Explain inode**: definition, what it stores, direct/indirect pointers diagram, name-in-directory point, `ls -i` and `stat`.

*Source (GfG): Inode in Operating System, File Allocation Methods, Difference Between FAT32 and NTFS — https://www.geeksforgeeks.org/operating-systems/inode-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/file-allocation-methods/, https://www.geeksforgeeks.org/difference-between-fat32-and-ntfs/*

**Previous MCQ questions:**
- **A system has two IDE hard drives that are each divided into primary and extended partitions, which drive letter is assigned to the primary partition of the second drive?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 42 (ET: N/A)]*
- **Which of the following is not a true statement?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Which of the following file name extension suggests that the file is backup of another file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*
- **"INI" extension refers usually what kind of file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **NTFS stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **(খ) Unix file system এর প্রকারভেদ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 610 (ET: N/A)]*
- **কোন ড্রাইভে ‘My Document’ রাখা হয় এবং NTFS কী?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*
- **A file system with 300 GB uses a file descriptor with 8 direct block address, 1 indirect block address and 1 doubly indirect block address. The size of each disk block is 128 Bytes and the size of each disk block address is 8 Bytes. The maximum possible file size in this file system.** *[BAUST Assistant Programmer 2021 compact it 917 (ET: N/A)]*
- **(খ) Direct or Random Access File-প্রক্রিয়াকরণ চিত্রসহ বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095 (ET: N/A)]*
- **(a) An I/O system with a simple disk gets an average 50 I/O requests per second and average time for a disk to serve an I/O request is 10ms. Calculate the utilization of I/O system.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*
- **Explain inode data structures in Linux OS.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220-1221 (ET: N/A)]*

## Process Synchronization (Semaphores & Critical Section) (2, 4)

**Process synchronization** coordinates multiple processes or threads that share data, so they do not interfere with each other and corrupt it. Real-life analogy: a single-user toilet with a key. Only the person holding the key can enter; others wait outside until the key is returned.

### Why do we need it?

- Processes run concurrently and may share memory, files or devices.
- The OS can switch (pre-empt) a process at **any instruction**. So two processes can be half-way through updating the same data.
- Without control, the result depends on timing. This is called a **race condition**.

### Race condition (with example)

```
Shared counter = 5. Two threads each do: counter = counter + 1
(each "+1" is really: LOAD, ADD, STORE)

Thread A: LOAD 5
Thread B: LOAD 5        <- reads the same OLD value
Thread A: ADD -> 6, STORE 6
Thread B: ADD -> 6, STORE 6   <- overwrites A's work
Final = 6, but the correct answer is 7. One update is LOST.
```
Other classic cases: two ATMs withdrawing from one account, two clerks booking the same seat, two programs updating one file (**lost update**, **inconsistent data**).

### Structure of a process with a critical section

```
do {
    ENTRY SECTION      <- ask permission (lock / wait)
        CRITICAL SECTION   <- touches shared data
    EXIT SECTION       <- release (unlock / signal)
    REMAINDER SECTION  <- everything else
} while (true);
```

### The critical section problem: 3 requirements

| Requirement | Meaning |
|---|---|
| Mutual exclusion | At most ONE process inside its critical section at a time |
| Progress | If nobody is inside, a process that wants in must not be postponed forever; processes in the remainder section cannot block others |
| Bounded waiting | A limit on how many times others may enter before a waiting process gets its turn (no starvation) |

### Solutions to the critical section problem

1. **Software solutions**: Peterson's algorithm (two processes; uses `flag[]` and `turn`).
2. **Hardware support**: disabling interrupts (single CPU only), atomic instructions `Test-and-Set` and `Compare-and-Swap`.
3. **OS/Language tools**: mutex lock, semaphore, monitor, condition variable.

```
Peterson's algorithm for process i (j is the other process):
   flag[i] = true;        // I want to enter
   turn = j;              // but you go first if you also want
   while (flag[j] && turn == j);   // wait
   ... critical section ...
   flag[i] = false;       // I am done
```
It satisfies mutual exclusion, progress and bounded waiting (for 2 processes).

### Semaphores

A **semaphore** is an **integer variable** accessed only by two **atomic** operations (they cannot be interrupted half-way).

```
wait(S)   (P, down):   S = S - 1;  if S < 0 -> the process BLOCKS (goes to the waiting queue)
signal(S) (V, up):     S = S + 1;  if S <= 0 -> wake ONE blocked process
```
(In the simple textbook busy-wait form: `wait: while (S <= 0); S--;` and `signal: S++;`.)

| Type | Values | Use |
|---|---|---|
| Binary semaphore | 0 or 1 | Mutual exclusion (lock) |
| Counting semaphore | 0 to N (any integer) | A pool of N identical resources (printers, buffer slots, DB connections) |

**Two-process example (S starts at 1):**
1. P1 runs `wait(S)`: S = 0, P1 enters.
2. P2 runs `wait(S)`: S is 0, so P2 waits.
3. P1 runs `signal(S)`: S = 1, P2 is woken and enters (S becomes 0).

### Worked examples

**Example 1 (counting semaphore):** initial 10; 6 `wait` and 4 `signal` => 10 - 6 + 4 = **8**.

**Example 2:** semaphore initial 3 (3 printers). 5 processes call wait: values 2, 1, 0, -1, -2. The first 3 enter; 2 block. The negative number's size (2) = number of blocked processes (in the blocking implementation).

**Example 3:** binary semaphore S=1. Three wait() calls, no signal: first succeeds (S=0), other two block.

### Producer-consumer with semaphores (classic)

```
semaphore mutex = 1;     // protects the buffer
semaphore empty = N;     // free slots
semaphore full  = 0;     // filled slots

Producer:  wait(empty); wait(mutex); add item;    signal(mutex); signal(full);
Consumer:  wait(full);  wait(mutex); remove item; signal(mutex); signal(empty);
```
Order matters: doing `wait(mutex)` before `wait(empty)` can cause **deadlock**.

### Mutex vs semaphore

| Point | Mutex | Semaphore |
|---|---|---|
| Type | Locking mechanism | Signalling mechanism |
| Value | Locked / unlocked | Integer (binary or counting) |
| Ownership | Only the owner can unlock | Any process can signal |
| Number of holders | One | Up to N (counting) |
| Typical use | Protect critical section | Pool of resources, ordering/signalling between processes |

Other tools: **spinlock** (busy-wait, good for very short waits on multi-core), **monitor** (language-level, one process active inside at a time, with condition variables), **condition variable** (wait/signal inside a monitor).

### Fixing the "two applications updating one file" problem

```
Problem type : lost update / race condition / inconsistent data
               (a data CONSISTENCY / isolation problem)
Fix          : make the read-modify-write one ATOMIC critical section
  - exclusive file lock (flock / fcntl / LockFileEx) = advisory or mandatory lock
  - mutex or binary semaphore (named/system-wide if two processes)
  - or write to a database with transactions (ACID) and locking
Best choice  : an exclusive (write) lock held for the whole read-modify-write,
               released in a finally block; readers can share a read lock.
```
Justify: it guarantees mutual exclusion, is simple, and works across independent processes; keep the locked region as small as possible to avoid slowing others.

### Improving semaphore performance

- Use a **blocking (sleep/wakeup) implementation** instead of busy waiting, so no CPU is wasted.
- Keep the **critical section very short**; do slow work (I/O) outside it.
- **Fine-grained locking**: many small semaphores instead of one global one.
- Use **counting semaphores** or **reader-writer locks** to allow concurrency where safe.
- Use **priority inheritance** to avoid priority inversion.
- Use spinlocks for tiny waits on multi-core; use lock-free atomics where possible.
- Always take multiple semaphores in the **same order** to avoid deadlock.

### Problems with semaphores

- **Deadlock** (circular wait), **starvation** (a process waits forever), **priority inversion** (low-priority holder blocks a high-priority task), **busy waiting** in simple versions, and **programmer errors** (forgetting `signal`, wrong order).

![Semaphore example diagram showing two processes contending for a critical section with a semaphore S initialised to 1, where wait decrements the value and blocks a process if it goes negative and signal increments it and wakes a waiting process](images/semaphore-example.webp)

*A semaphore is just an **integer plus two atomic operations**. **wait(S)** (also called P or down) **decrements** S, and if S becomes negative the process is **blocked and put on the semaphore's queue**. **signal(S)** (V or up) **increments** S, and if a process is waiting it is **woken**. Both must be atomic, otherwise the semaphore itself becomes a race condition. Two kinds: a **binary semaphore** holds only 0 or 1 and enforces mutual exclusion; a **counting semaphore** can hold any value and is used when there are **N identical resources**. The exam distinction from a **mutex**: a **mutex has an owner — only the thread that locked it may unlock it** — while **any** process may signal a semaphore, which is what lets a semaphore be used for signalling between processes, not just locking. Misusing them causes **deadlock** (two processes waiting on each other's semaphore) or **priority inversion**. (Diagram: GeeksforGeeks, "Semaphores in Process Synchronization".)*
Whichever thread's `wait()` succeeds enters; the other waits until `signal()`.

### Common exam traps & quick MCQ facts

- A **critical section** is the program segment that accesses **shared resources** and must not be executed by more than one process at a time.
- Three requirements: **mutual exclusion, progress, bounded waiting**.
- `wait` = P = down = decrement; `signal` = V = up = increment (P and V are Dutch words, from Dijkstra).
- Semaphore operations are **atomic**.
- Binary semaphore values: 0 and 1; counting semaphore: unrestricted integer.
- Counting semaphore start 10, 6 waits, 4 signals = **8**.
- Mutex has **ownership**; semaphore does not.
- Peterson's algorithm works for **two** processes.
- Race condition = result depends on the order/timing of execution.
- Semaphores were invented by **Edsger Dijkstra** (1965).
- Disabling interrupts works only on a single-processor system.

### How to answer the previous questions

- **Counting semaphore 10, 6 waits, 4 signals**: 10 - 6 + 4 = 8.
- **A critical section is...**: the code segment where shared data is accessed; only one process at a time.
- **BUET two applications updating same file**: name the problem (race condition, lost update, inconsistent data); solution = exclusive lock / mutex / binary semaphore / transactions; explain mechanism and justify.
- **What is a semaphore? Improve performance**: definition, wait/signal, types, then the "Improving semaphore performance" list.
- **Race condition (Bangla)**: define, give the counter or bank example above, mention prevention.
- **Critical section problem and its solution**: define, show the entry/critical/exit/remainder structure, the 3 requirements, then Peterson/semaphore/mutex solutions.

*Source (GfG): Semaphores in Process Synchronization, Critical Section in Synchronization, Mutex vs Semaphore — https://www.geeksforgeeks.org/operating-systems/semaphores-in-process-synchronization/, https://www.geeksforgeeks.org/operating-systems/critical-section-in-synchronization/, https://www.geeksforgeeks.org/operating-systems/mutex-vs-semaphore/*

**Previous MCQ questions:**
- **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is___** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **A critical section is a program segment-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*

**Previous Written questions:**
- **Two independent applications running concurrently attempt to update the same file located at the same file location. Both applications may read and modify the file at nearly the same time, creating a possibility of race conditions, lost updates, or inconsistent data. What type of consistency problem can occur in this situation, and which synchronization technique(s) should be used to ensure that only one application can safely update the file at a time? Explain the mechanism and justify the most appropriate solution.** *[BSCCPL AME 21-08-2026 (BUET)]*
- **What is Semaphore? How would you improve performance when using semaphores?** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 504 (ET: N/A)]*
- **(গ) Process Synchronization এর ক্ষেত্রে Race condition ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*
- **(ক) Critical Section Problem কী? ইহা কীভাবে সমাধান করা যায়?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*

## Windows & System Administration (0, 5)

Alongside Linux, this exam bank also tests practical Windows system administration: booting, domain/workgroup, Active Directory, command-line tools and Windows versions.

### Booting basics

**Booting** = the start-up process that loads the operating system from secondary storage (HDD/SSD) into RAM when the computer is powered on. The OS must be in main memory to manage hardware and software.

| Type | Meaning | Example |
|---|---|---|
| Cold (hard) boot | Start from a fully powered-off state; full POST | Press the power button |
| Warm (soft) boot | Restart without cutting power; skips some hardware checks | Start > Restart, Ctrl+Alt+Del |

- **POST (Power-On Self-Test)**: firmware checks CPU, RAM, keyboard, display, storage. Errors show as messages or **beeps**.
- **BIOS / UEFI**: firmware in ROM/flash that runs POST and finds the boot device by the **boot order**. UEFI is the modern replacement of BIOS (supports GPT disks, Secure Boot, large disks).
- **Bootstrap loader**: small program in ROM that locates and loads the OS kernel.
- **MBR (Master Boot Record)**: first sector of the disk; holds the **partition table** and **boot code**. (UEFI/GPT systems use an EFI System Partition instead.)

### The Windows booting process (step by step)

```
1. Power on        -> CPU starts running firmware (BIOS/UEFI)
2. POST            -> firmware tests CPU, RAM, storage, keyboard, display
3. Boot device      -> firmware picks the drive using the boot order
4. Boot sector/MBR  -> MBR code (or UEFI boot loader) finds the active partition
5. Boot manager     -> Windows Boot Manager (bootmgr) reads the Boot Configuration Data (BCD);
                       shows a menu if several OSs exist (dual boot)
6. OS loader        -> winload.exe loads the Windows kernel (ntoskrnl.exe), HAL and boot drivers
7. Kernel init      -> kernel starts, loads the registry (SYSTEM hive), drivers and services
8. Session manager  -> smss.exe starts; winlogon.exe shows the login screen
9. Login            -> user logs in, explorer.exe starts the desktop
```
(Steps 5-9 file names are standard Windows facts, not from GfG.)

![The boot sequence from power-up down to operation: system startup in BIOS, stage 1 bootloader in the master boot record, stage 2 bootloader such as GRUB, then the kernel, then init in user space](images/boot-process-gfg.webp)

*The same chain on any operating system, each stage loading the next — which is why it is called **bootstrapping**. **Power on:** the CPU jumps to a fixed address in **ROM**, where the **BIOS/UEFI firmware** lives (it is firmware, so it works with no disk present). **POST** tests RAM, keyboard and essential hardware, reporting faults as **beep codes**. The **boot order**, stored in **CMOS** and kept alive by the **CMOS battery**, picks the device. The **stage-1 boot loader** sits in the **MBR** — the first 512 bytes of the disk — or, on UEFI systems, in the **EFI System Partition**; it loads a **stage-2 loader** (**Windows Boot Manager**, or **GRUB** on Linux), which loads the **OS kernel into RAM**. The kernel then starts **drivers and services**, and finally the **login screen**.

**BIOS vs UEFI** is the standard comparison: BIOS is 16-bit, uses **MBR**, and is limited to **2 TB** disks and four primary partitions; **UEFI** is modern, uses **GPT**, boots faster, has a graphical setup and supports **Secure Boot**. A **cold boot** is from power-off; a **warm boot** is a restart that skips most of POST. (Diagram: GeeksforGeeks, "What happens when we turn on a computer?".)*

### Dual booting

Two or more operating systems on one computer, each normally in its own **partition**. A **boot manager/boot loader** (Windows Boot Manager, GRUB for Linux) shows a menu at start-up so the user picks one. Resources (disk space) are divided between the OSs; only one runs at a time.

### Domain vs Workgroup

| Point | Workgroup | Domain |
|---|---|---|
| Model | Peer-to-peer | Client/server |
| Administration | Distributed - each PC managed separately | Centralised on a Domain Controller |
| User accounts | Local on every PC | One account works on any PC of the domain |
| Security | Weak, each PC sets its own | Strong, central policies |
| Scale | Small LAN (home, small shop, school lab), usually up to ~20 PCs | Large business and public networks |
| Cost/setup | Cheap, easy | Needs a server and an administrator |
| Same subnet | Usually required | Not required |

### Active Directory (AD)

- **Definition**: a directory service by Microsoft that **centrally stores information about users, computers, groups, printers and other resources** on a Windows network, and lets an administrator manage logins, permissions and policies from one place.
- **Domain Controller (DC)**: the server running AD DS; it **authenticates** (who are you?) and **authorises** (what may you do?) users.
- **Main parts**: domain, organisational unit (OU), user/group/computer objects, **Group Policy**, forest/tree, DNS integration.
- **Services**: Single sign-on, centralised password policy, software deployment, file/print access rights, auditing.

**Do three departments with 50-70 employees need AD? Yes.** About 150-210 computers is far too many to manage as a workgroup. With AD:
- one username/password works on every PC;
- the administrator creates one **OU per department** and applies **Group Policy** (password rules, USB block, wallpaper, software);
- permissions are given to **groups** (e.g. Accounts can open the finance share, others cannot);
- a new employee or a leaver is handled once, centrally; audits and backups are easier;
- if one DC fails, a second DC can take over (replication).

### Useful Windows command-line tools

| Command | Use |
|---|---|
| `ipconfig` | Show IP address, subnet mask, default gateway of this PC |
| `ipconfig /all` | Full details: MAC address, DNS, DHCP |
| `ipconfig /release` and `/renew` | Drop and renew the DHCP address |
| `ipconfig /flushdns` | Clear the DNS cache |
| `ping <host>` | Test connectivity |
| `tracert <host>` | Show the path (hops) to a destination (Linux: `traceroute`) |
| `nslookup <name>` | DNS lookup |
| `netstat -an` | Open connections and ports |
| `hostname`, `systeminfo` | Computer name; OS and hardware info |
| `tasklist`, `taskkill` | List / kill processes |
| `chkdsk`, `sfc /scannow` | Check disk; repair system files |
| `gpupdate /force` | Refresh Group Policy |

**How to check the IP address in Windows:** open Start, type `cmd`, press Enter, type `ipconfig`, read the **IPv4 Address** line.

### Other administration facts

- **Task Manager** (Ctrl+Shift+Esc): processes, performance, startup apps.
- **Registry** (`regedit`): database of OS and application settings. **Services** (`services.msc`), **Device Manager** (`devmgmt.msc`), **Disk Management** (`diskmgmt.msc`), **Event Viewer** (`eventvwr`), **Control Panel**.
- **Safe Mode**: loads only minimum drivers, used for troubleshooting (press F8 on older versions; via Recovery options on newer).
- **User account types**: Administrator, Standard user, Guest.
- **Windows versions**: 95, 98, ME, 2000, XP, Vista, 7, 8, 8.1, 10 (2015), **11 (2021)**. As of 2026 the current mainstream desktop version is Windows 11 (verify); Windows 10 reached end of support in October 2025 (verify).

### Common exam traps & quick MCQ facts

- POST comes **first**; it is done by BIOS/UEFI, not by the OS.
- MBR is the **first sector** of the hard disk; it has the partition table and boot code.
- Cold boot = from power off; warm boot = restart.
- `ipconfig` is Windows; `ifconfig`/`ip addr` is Linux. `tracert` is Windows; `traceroute` is Linux.
- Domain = centralised, client/server; Workgroup = decentralised, peer-to-peer.
- Domain controller runs **Active Directory**.
- Workgroup suits up to about 20 PCs; domain suits large organisations.
- Dual boot uses a boot manager menu (GRUB or Windows Boot Manager).
- Windows 11 was released in **2021**.
- Active Directory protocol for directory queries: **LDAP**; authentication protocol: **Kerberos** (not from GfG).

### How to answer the previous questions

- **Check the IP address in Windows CMD**: open cmd, run `ipconfig` (or `ipconfig /all`); read IPv4 address.
- **What is Active Directory? Do we need it for 3 departments x 50-70 users?**: define AD and DC, say yes, and list the benefits (central login, OU per department, Group Policy, group permissions, easier admin) as shown above.
- **Describe the Windows booting process**: give the numbered steps POST > boot device > MBR > boot manager > kernel > services > login, with the diagram.
- **Which Windows version is current?**: Windows 11 (as of 2026, verify); older exam papers may expect Windows 10 or earlier — answer according to the paper's year.
- **Domain vs workgroup**: use the comparison table (client/server vs peer-to-peer; central vs local accounts; large vs small).

*Source (GfG): What Happens When We Turn on Computer?, Booting and Dual Booting of Operating System, Difference Between Domain and Workgroup — https://www.geeksforgeeks.org/operating-systems/what-happens-when-we-turn-on-computer/, https://www.geeksforgeeks.org/operating-systems/booting-and-dual-booting-of-operating-system/, https://www.geeksforgeeks.org/computer-networks/difference-between-domain-and-workgroup/*

**Previous Written questions:**
- **How to check the IP address in the Windows Command Prompt?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Assume that an office has three departments and each department has 50 to 70 employees who are using computers with Windows operating systems... (a) What is Active Directory? Do you need an Active Directory for such an office? If yes, briefly explain its use under this circumstance.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 323 (ET: BIBM)]*
- **Describe the booting process in windows system.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)]*
- **১৯. বর্তমানে উইন্ডোজ অপারেটিং সিস্টেম এর কত তম ভার্সন বাজারজাত করা হয়েছে?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **What is main difference between Domain and Workgroup?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*

## Disk Scheduling Algorithms (0, 0)

Since this bank already tests file systems and disk I/O utilisation calculations, disk scheduling — how the OS orders competing requests to a mechanical hard disk's read/write head — is a natural, closely related topic. It is also called **I/O scheduling**.

### Why disk scheduling matters

A hard disk has platters divided into **tracks (cylinders)** and **sectors**. The arm must move to the right track before data can be read. The OS usually has many pending requests, and the **order** in which it serves them decides the total head movement.

**Disk access time = Seek time + Rotational latency + Transfer time**

| Part | Meaning |
|---|---|
| Seek time | Time to move the arm to the target track (the slowest part) |
| Rotational latency | Time for the wanted sector to rotate under the head (average = half a rotation) |
| Transfer time | Time to actually read/write the data |

**Goals**: minimise seek time, maximise throughput, keep response time low, be fair (no starvation).

Note: SSDs have no moving head, so these algorithms matter mainly for mechanical HDDs.

### The algorithms

```
FCFS  : serve requests in ARRIVAL order. Simple, fair, no starvation, but lots of
        useless back-and-forth movement.
SSTF  : Shortest Seek Time First - serve the request NEAREST the current head position.
        Low average seek; but far-away requests may STARVE and variance is high.
SCAN  : "elevator". Head moves in one direction serving requests, goes to the END of
        the disk, then reverses and serves on the way back.
C-SCAN: Circular SCAN. Serve in one direction only; at the end, JUMP back to the other
        end (no service on the return) and continue. More uniform waiting time.
LOOK  : like SCAN but go only as far as the LAST request in that direction, then reverse.
C-LOOK: like C-SCAN but go only to the last request, then jump to the first request
        at the other end.
```
Others: **LIFO** (newest first, good locality, can starve old requests), **RSS** (random), **N-Step SCAN** (queue split into groups of N, no starvation), **F-SCAN** (two queues: serve one while the other fills).

### Worked example (same data for all algorithms)

Head starts at **50**, disk tracks 0-199, requests in arrival order: **82, 170, 43, 140, 24, 16, 190**. Head moving toward higher numbers for the directional ones.

**FCFS** (with the request list 82,170,43,140,24,16,190):
```
50->82 = 32
82->170 = 88
170->43 = 127
43->140 = 97
140->24 = 116
24->16 = 8
16->190 = 174
Total = 642 tracks
```

**SSTF**: order 50 -> 43 -> 24 -> 16 -> 82 -> 140 -> 170 -> 190
```
7 + 19 + 8 + 66 + 58 + 30 + 20 = 208 tracks
```

**SCAN** (towards higher): 50 -> 82 -> 140 -> 170 -> 190 -> 199 (end) -> back 43 -> 24 -> 16
```
(199 - 50) + (199 - 16) = 149 + 183 = 332 tracks
```

**C-SCAN** (towards higher): go up to 199, jump to 0, then up to 43
```
(199 - 50) + (199 - 0) + (43 - 0) = 149 + 199 + 43 = 391 tracks
(The jump is counted here, as GfG does; some books do not count the return jump.)
```

**LOOK**: 50 up to 190, then back down to 16
```
(190 - 50) + (190 - 16) = 140 + 174 = 314 tracks
```

**C-LOOK**: 50 up to 190, jump to 16, then up to 43
```
(190 - 50) + (190 - 16) + (43 - 16) = 140 + 174 + 27 = 341 tracks
```

| Algorithm | Total movement | Starvation? |
|---|---|---|
| FCFS | 642 | No |
| SSTF | 208 (best here) | Yes |
| SCAN | 332 | No |
| C-SCAN | 391 | No |
| LOOK | 314 | No |
| C-LOOK | 341 | No |

**Second small example:** head at 53, requests 98, 183, 37, 122, 14, 124, 65, 67 (disk 0-199).
- FCFS: 45+85+146+85+108+110+59+2 = **640**.
- SSTF order 65, 67, 37, 14, 98, 122, 124, 183 = 12+2+30+23+84+24+2+59 = **236**.

### How to compute (steps)

1. Write the head position and the request list.
2. Decide the order of service (arrival, nearest, or sweep).
3. Sum the absolute differences of consecutive positions (include the end track 0 or max for SCAN/C-SCAN; stop at the last request for LOOK/C-LOOK).
4. Average seek = total / number of requests (if asked).

### Advantages and disadvantages

| Algorithm | Advantage | Disadvantage |
|---|---|---|
| FCFS | Fair, simple | Long seeks, poor performance |
| SSTF | Low average seek | Starvation, high variance |
| SCAN | High throughput, no starvation | Goes to disk end needlessly; middle tracks served more often |
| C-SCAN | Uniform wait time | Extra jump, wasted time at light load |
| LOOK / C-LOOK | No useless trip to the end | Slightly more complex; new requests may wait |

![SCAN disk scheduling diagram: the disk head starts at a track, sweeps in one direction servicing every request it passes until it reaches the end of the disk, then reverses and sweeps back servicing the remaining requests](images/disk-scan.jpg)

***SCAN is the "elevator" algorithm** — the head sweeps to one end of the disk servicing every request it passes, then reverses and sweeps back, exactly like a lift that goes to the top floor before coming down. Compare the family. **FCFS** serves requests in arrival order, which causes wild head movement. **SSTF** always picks the nearest request, which is efficient but **starves** far-away requests. **SCAN** fixes starvation by guaranteeing every track is reached each sweep, but it travels all the way to the physical end even if no request is there — which is what **LOOK** corrects by turning around at the **last request** instead. **C-SCAN** and **C-LOOK** go one step further: after reaching the end they **jump straight back to the start without servicing on the return**, which gives a more **uniform wait time** for every track. (Diagram: GeeksforGeeks, "Disk Scheduling Algorithms".)*

### Common exam traps & quick MCQ facts

- Seek time is the **dominant** part of disk access time.
- **SSTF** can cause starvation; **FCFS** cannot.
- **SCAN = elevator algorithm**.
- C-SCAN gives a more **uniform** waiting time than SCAN.
- LOOK and C-LOOK do **not** travel to the physical end of the disk.
- Average rotational latency = **half** of one rotation time.
- Rotation time for 7200 rpm = 60/7200 s = 8.33 ms; average latency = 4.17 ms.
- Disk scheduling is useful only when **several requests are pending** (with one request all algorithms are equal).
- Choose SSTF or LOOK for general use; SCAN/C-SCAN for heavy load.
- FCFS is the baseline against which others are compared.

### How exam questions on this topic look

- **"Find total head movement using FCFS/SSTF/SCAN..."**: follow the computation steps and show a track-by-track sum.
- **"Which algorithm can cause starvation?"**: SSTF (and LIFO).
- **"Which is called the elevator algorithm?"**: SCAN.
- **"Difference between SCAN and C-SCAN / SCAN and LOOK"**: use the descriptions above.
- **"Define seek time, rotational latency, transfer time"**: use the table at the top.

*Source (GfG): Disk Scheduling Algorithms — https://www.geeksforgeeks.org/operating-systems/disk-scheduling-algorithms/*

## I/O Systems & Device Management (Buffering & Spooling) (0, 0)

This bank's Process Management topic already touches on I/O-bound processes moving to the Waiting state. How the OS actually manages I/O devices efficiently is a natural, plausible next question.

### I/O hardware basics

- **I/O devices** are of three kinds: **block devices** (disk, USB drive - fixed-size blocks, random access), **character devices** (keyboard, mouse, serial port - stream of bytes), and **network devices**.
- A device connects to the computer through a **port/bus**; a **device controller** (hardware on the device) and a **device driver** (software in the OS) make it work.
- The CPU talks to a controller through its **registers** (status, command, data-in, data-out). Two ways to address them: **port-mapped I/O** (special I/O instructions and a separate address space) and **memory-mapped I/O** (registers appear as normal memory addresses).

### Three ways to do I/O

| Technique | How it works | CPU involvement |
|---|---|---|
| Programmed I/O (polling / busy waiting) | CPU keeps checking the device status bit in a loop | Very high - wastes CPU |
| Interrupt-driven I/O | CPU starts the I/O and runs other work; the device raises an **interrupt** when ready | Medium - one interrupt per byte/word |
| DMA (Direct Memory Access) | A **DMA controller** moves a whole block between device and memory; CPU is interrupted only once at the end | Lowest - best for big transfers |

```
DMA steps:
 1. CPU programs the DMA controller: device, memory address, byte count, direction
 2. DMA controller takes the bus ("cycle stealing") and moves data straight to/from RAM
 3. Controller decrements the count until it reaches 0
 4. DMA raises ONE interrupt: "transfer complete"
```

### Buffering

A **buffer** is a temporary memory area holding data while it moves between a device and a program (or between two devices). It exists because of **speed mismatch** (fast CPU vs slow device), **different transfer sizes**, and to support **copy semantics**.

```
No buffering     : the process waits for every device operation
Single buffering : one buffer - while the CPU processes it, the device cannot fill it
Double buffering : TWO buffers - device fills one while the CPU works on the other,
                   so the CPU rarely waits
Circular buffer  : many buffers in a ring (producer-consumer, e.g. keyboard, network)
```
Time example: if reading a block takes T = 5 units and processing takes C = 3, single buffering needs about max(T, C)+... per block approx T + C = 8; double buffering overlaps them, about max(T, C) = 5 per block.

### Caching

A **cache** keeps a **copy** of data in faster memory (e.g. disk blocks in RAM - the **buffer/page cache**). A buffer may hold the only copy; a cache holds a copy of data that also exists elsewhere.

### Spooling (Simultaneous Peripheral Operation On-Line)

Spooling stores the data in a **spool area on disk** until the device is ready. It is used for devices that can serve only **one job at a time**, such as a printer.

```
Program 1 ┐
Program 2 ├-> write to SPOOL (disk queue, FIFO) -> printer takes one job at a time
Program 3 ┘
```

**Why needed**: avoids CPU idle time; handles speed mismatch; stops the output of different users from mixing; overlaps CPU work with I/O of **other** jobs.

**Advantages**: CPU and I/O run in parallel; applications run at CPU speed; orderly FIFO handling; supports remote/multi-user jobs.
**Disadvantages**: needs a lot of disk space; more disk traffic; when the spool is full, new jobs must wait.

| Point | Buffering | Spooling |
|---|---|---|
| Overlaps | I/O of a job with the **same** job's execution | I/O of one job with execution of **other** jobs |
| Storage | Main memory (small) | Disk (large) |
| Purpose | Smooth the speed mismatch | Serialise access to a one-job-at-a-time device |
| Efficiency | Less | More |
| Example | Streaming video buffer, keyboard buffer | Print queue |

![Spooling diagram: several processes send output to a spool area on disk, which holds the jobs in a queue, and a slow device such as a printer takes them from the queue one at a time](images/spooling.jpg)

***SPOOL stands for Simultaneous Peripheral Operations On-Line.** The problem it solves: a printer is thousands of times slower than the CPU, so if a process waited for it the CPU would sit idle. Instead the output is written to a **spool area on disk** and the process carries on immediately; the printer then drains that queue at its own pace. This also lets **many processes share one device safely**, since each job is a separate file in the queue rather than interleaved characters. Compare with **buffering**, which is the usual exam pairing: **buffering overlaps I/O with computation for the *same* job and uses a small area of main memory**, while **spooling overlaps the I/O of one job with the computation of *another* job and uses the disk**. (Diagram: GeeksforGeeks, "Spooling in Operating System".)*
Each program finishes "printing" instantly; the slow work happens later in the background.

### Device drivers and the layered I/O software

```
User-level I/O library / application
System call interface (read, write, ioctl)
Device-independent OS software  (naming, buffering, protection, scheduling, error handling)
Device drivers                  (hardware-specific commands)
Interrupt handlers              (handle completion of I/O)
Hardware (controller + device)
```
A **device driver** translates generic OS calls into commands the particular hardware understands. The **kernel I/O subsystem** provides scheduling, buffering, caching, spooling, device reservation and error handling.

### Interrupt basics for I/O

When a device finishes, it sends an **interrupt**; the CPU saves its state, runs the **interrupt service routine (ISR)** from the interrupt vector, then resumes the interrupted program.

### Common exam traps & quick MCQ facts

- **SPOOL = Simultaneous Peripheral Operation On-Line.**
- Spooling uses **disk**; buffering uses **main memory**.
- DMA frees the CPU: only **one interrupt per block**, not per byte.
- Double buffering overlaps filling and processing.
- Polling = busy waiting; interrupt-driven = device notifies the CPU.
- Keyboard = character device; disk = block device.
- A printer queue is the standard example of spooling.
- **Cycle stealing** = DMA takes bus cycles from the CPU.
- A **device driver** is hardware-specific; the OS is device-independent above it.
- A cache holds a **copy**; a buffer may hold the only copy of data.

### How exam questions on this topic look

- **"What is spooling? Why needed?"**: definition (full form), reasons, example with printer, advantages/disadvantages.
- **"Buffering vs spooling"**: use the comparison table.
- **"What is DMA?"**: definition, 4 steps, why it saves CPU time.
- **"Types of buffering"**: single, double, circular.
- **"Device driver?"**: translates OS calls into hardware commands.

*Source (GfG): Spooling in Operating System, I/O Hardware in Operating System, Kernel I/O Subsystem — https://www.geeksforgeeks.org/operating-systems/spooling-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/i-o-hardware-in-operating-system/, https://www.geeksforgeeks.org/kernel-i-o-subsystem-in-operating-system/*

## Real-Time Operating Systems (RTOS) (0, 0)

Since this bank's OS Concepts topic already names real-time systems as a type of OS, a dedicated, deeper question on RTOS is a plausible and commonly asked next step.

### What is an RTOS?

A **Real-Time Operating System (RTOS)** accepts and processes a large number of events, mostly external to the computer, **within certain deadlines**. Being fast on average is not enough: the **result must be correct AND on time**. Being late even once can be a failure.

Analogy: a car airbag. A perfectly computed "inflate now" that arrives 1 second late is useless.

### Key characteristics

- **Deterministic**: response time is predictable and bounded (worst case is known).
- **Deadline-driven**: every task has a time limit.
- **Priority-based preemptive scheduling**: a higher-priority task can interrupt a lower one immediately.
- **Small, fast kernel**: very short context switch and interrupt latency (a few microseconds).
- **Multitasking** with inter-task communication (queues, semaphores, mutexes, event flags).
- Usually **embedded** (runs inside a device), small memory footprint, little or no virtual memory.

### Types of RTOS

| Type | Deadline miss means | Examples |
|---|---|---|
| Hard real-time | Total system failure, possibly loss of life | Airbag, pacemaker, flight control, industrial robots, air traffic control, missile guidance |
| Firm real-time | Result becomes useless, but not catastrophic; the late result is discarded | Some multimedia, transaction systems, assembly-line sorting |
| Soft real-time | Quality drops, system keeps working | Video streaming, online gaming, digital audio, VoIP |

```
Value of the result vs time:
 Hard : value drops to a big NEGATIVE (disaster) after the deadline
 Firm : value drops to ZERO after the deadline
 Soft : value DECREASES gradually after the deadline
```

### Important RTOS terms (not from GfG)

| Term | Meaning |
|---|---|
| Deadline | Latest time by which a task must finish |
| Jitter | Variation in the response/start time of a periodic task |
| Interrupt latency | Time from the interrupt signal to the first instruction of the handler |
| Context-switch time | Time to switch from one task to another |
| Periodic / aperiodic / sporadic task | Repeats at a fixed period / random arrival / random arrival with a hard deadline |
| Priority inversion | Low-priority task holds a lock needed by a high-priority one; solved by **priority inheritance** |

### Real-time scheduling algorithms (not from GfG)

- **Rate Monotonic Scheduling (RMS)**: static priorities; **shorter period = higher priority**. For n tasks it is guaranteed schedulable if CPU utilisation U <= n(2^(1/n) - 1) (about 69% for large n).
- **Earliest Deadline First (EDF)**: dynamic priorities; the task with the nearest deadline runs first. Can reach 100% utilisation on one CPU.
- Utilisation U = sum of (execution time / period) for every task.

**Worked example:** two periodic tasks: T1 runs 1 ms every 4 ms; T2 runs 2 ms every 8 ms.
- U = 1/4 + 2/8 = 0.25 + 0.25 = **0.5 (50%)**. EDF needs U <= 1 -> schedulable. RMS bound for n=2 is 2(sqrt2 - 1) = 0.828 -> 0.5 <= 0.828, schedulable.

### Hard vs soft vs general-purpose OS

| Point | General-purpose OS (Windows, desktop Linux) | RTOS |
|---|---|---|
| Goal | Good average throughput, fairness | Guaranteed worst-case timing |
| Scheduling | Time-sharing, fairness-focused | Strict priority, preemptive |
| Missing a deadline | Just feels sluggish | Can be a safety failure (hard RT) |
| Memory | Virtual memory, big | Small, often no paging (paging causes unpredictable delay) |
| Examples | Windows, Ubuntu | VxWorks, FreeRTOS, QNX, RTLinux, Zephyr, RTEMS |

### Advantages and disadvantages

**Advantages**: maximum utilisation of devices/system; very low task-switching time; high-priority work always runs first; ideal for embedded systems with small programs; reliable, predictable operation; good memory allocation.

**Disadvantages**: limited number of tasks run at the same time; expensive; complex algorithms needing specialist skill; needs specific device drivers and interrupt signals; thread priority setting is difficult; lower-priority tasks may be starved.

### Applications

Industrial control, medical devices (pacemaker, ventilator), automotive (ABS, airbag, engine control), aerospace and defence, robotics, telecom switches, digital cameras, smart-home gadgets.

| | **Hard real-time** | **Soft real-time** |
|---|---|---|
| Missing a deadline | **catastrophic failure** | **degraded quality**, tolerable |
| Examples | **airbag deployment**, pacemaker, nuclear plant control, flight control | video streaming, online gaming, VoIP |
| Guarantee | the deadline is **absolute** | **best effort** |

**The defining property of an RTOS is not speed but predictability.** A general-purpose OS
optimises **average** performance and throughput; an RTOS guarantees a **worst-case bound**.
A system that usually responds in 1 ms but occasionally takes 50 ms is **useless** for an
airbag, even though its average is excellent.

**The properties that deliver that guarantee:** **deterministic timing** (a known worst
case), **preemptive priority-based scheduling** (the highest-priority ready task runs
**immediately**, preempting anything lower), **minimal interrupt latency**, and a **small,
fast kernel**.

**Priority inversion** is the classic RTOS problem to name: a **high**-priority task waits
on a lock held by a **low**-priority task, which is itself preempted by a **medium**-priority
task — so the high-priority task is effectively blocked by the medium one. The fix is
**priority inheritance**, where the low-priority holder temporarily inherits the waiting
task's priority. (This famously nearly ended the **Mars Pathfinder** mission.)

Scheduling algorithms used: **Rate Monotonic (RMS)** — static priority, shorter period gets
higher priority — and **Earliest Deadline First (EDF)** — dynamic priority. Examples:
**VxWorks, QNX, FreeRTOS, RTLinux**.
An RTOS is built around one guarantee: whatever else is running, the most time-critical task gets the CPU immediately.

### Common exam traps & quick MCQ facts

- Hard RTOS: deadline miss = **failure** (airbag, pacemaker, missile). Soft RTOS: **degraded** quality (video, audio, games).
- RTOS stresses **predictability (determinism)**, not raw speed.
- Scheduling: **priority-based, preemptive**.
- Examples: VxWorks, FreeRTOS, QNX, RTLinux, uC/OS.
- RTOS usually avoids **virtual memory/paging** because it makes timing unpredictable.
- RMS = static, shorter period first; EDF = dynamic, earliest deadline first.
- Firm RTOS: late result is **discarded**.
- Task-switching time in modern RTOS: about **microseconds**.
- Used in embedded systems.

### How exam questions on this topic look

- **"What is RTOS? Types?"**: definition + hard/soft/firm table with examples.
- **"Difference between hard and soft real-time"**: consequence of missing a deadline + examples.
- **"Why not use Windows for an airbag?"**: no guaranteed worst-case response; fairness scheduling; paging delays.
- **"Name RTOS examples/applications"**: lists above.
- **"Advantages/disadvantages"**: lists above.

*Source (GfG): Real Time Operating System (RTOS) — https://www.geeksforgeeks.org/operating-systems/real-time-operating-system-rtos/ ; RMS/EDF section, jitter, latency terms are (not from GfG)*

## Distributed Operating Systems (0, 0)

This bank's OS Concepts topic already lists "distributed OS" as one type among several; a dedicated question on how it actually works is a plausible next step.

### What is a distributed OS?

A **Distributed Operating System (DOS)** manages a group of **independent, networked computers** and presents them to the user as **one single system**. Applications run on multiple interconnected computers, with better communication and integration than a plain network OS. The user does not need to know which machine does the work.

Analogy: a restaurant chain with many kitchens - you just order; the system decides which kitchen cooks.

### Main components

| Component | Role |
|---|---|
| Workstation | General-purpose computer giving the user interface and local resources |
| Terminal | Simple I/O device that depends on remote processing |
| File server | Central storage and retrieval of files across the network |
| Database server | Data consistency, transactions, concurrent access |
| Computer node | Executes tasks and cooperates on distributed applications |
| Communication network | LAN, WAN or special network connecting all parts |

### Key features

```
Resource sharing : files, processors, printers and storage usable as if local
Transparency     : hides WHERE a resource is, or that a process moved
                   (access, location, migration, replication, concurrency, failure transparency)
Fault tolerance  : if a node fails, others can continue
Scalability      : add more machines to grow capacity
Openness         : standard interfaces allow different hardware/software to join
Concurrency      : many tasks run on many nodes at the same time
```

### Types / system models

- **Client-server**: clients request services; servers provide them (central management).
- **Peer-to-peer (P2P)**: every node is both client and server; no central control, resilient.
- **Middleware**: software layer hiding network details with message passing and **RPC (Remote Procedure Call)**.
- **Three-tier**: presentation (client), logic (processing nodes), data (storage).
- **N-tier**: more layers that scale independently.

### How it works (simple steps)

1. A user submits a job to the system.
2. The OS (scheduler) picks a suitable node, considering load.
3. Data and code move by **message passing** or RPC over the network.
4. The node runs the job; the result returns to the user.
5. If the node fails, the job may be restarted on another node.

### Distributed vs parallel vs network OS

```
Parallel system     : many processors SHARE memory and work TOGETHER on one problem
                      (tightly coupled, inside one machine)
Distributed system  : many INDEPENDENT computers, each with own memory, connected by a network
                      (loosely coupled)
Network OS          : users KNOW about the separate machines and log in to them explicitly
```

| Point | Centralised OS | Network OS | Distributed OS |
|---|---|---|---|
| Machines | One | Many, visible to user | Many, appear as one |
| Transparency | Not applicable | Low | High |
| Failure impact | Total | Per machine | Others can continue |
| Examples | Windows, Linux (single PC) | Novell NetWare, Windows Server networking | LOCUS, MICROS, Amoeba (not from GfG) |

### Advantages and disadvantages

**Advantages**: resource sharing; reliability and fault tolerance; speed-up by parallel work; scalability; load balancing; reduced load on any single host.
**Disadvantages**: complex software; needs a **reliable network** (network failure breaks it); security is harder (authentication, OTP); data consistency and synchronisation (no common clock) are difficult; higher cost; hard to debug.

### Real-world uses

Cloud platforms (AWS, Azure, GCP), IoT networks, distributed databases, CDNs, HPC clusters, distributed file systems (HDFS, GFS, CephFS), banking and airline reservation across branches.

### Security

Authentication using username/password or user keys, and **One Time Passwords (OTP)**; also encryption and access control (not from GfG).

**A distributed OS manages a collection of independent machines but presents them to the
user as a single system** — the user never needs to know which node holds a file or runs a
process. That illusion is called **transparency**, and its forms are the examinable list:

| Transparency | Hides |
|---|---|
| **Access** | the difference between local and remote resources |
| **Location** | **where** a resource physically is |
| **Migration** | that a resource **moved** |
| **Replication** | that there are **several copies** |
| **Concurrency** | that **others are using it too** |
| **Failure** | that a component **has failed** |

| Advantages | Disadvantages |
|---|---|
| **resource sharing**, speed-up through parallelism | **complex** to design and debug |
| **reliability** — one node failing need not stop the system | depends entirely on the **network** |
| **incremental growth** — add nodes as needed | **security** across many machines is harder |

**The hard problems are the ones examiners ask about:** there is **no global clock**, so
ordering events across nodes needs **logical clocks (Lamport timestamps)**; **mutual
exclusion and deadlock detection** must work without shared memory; and **partial failure**
— one node dying while others continue — has no equivalent in a single machine.

Keep it apart from a **network OS**, where the user **knows** there are separate machines
and explicitly logs in or copies files between them; the distributed OS hides that entirely.
Examples: **Amoeba**, **Plan 9**, and in practice today **cluster and cloud** systems.
The "single system" box is a carefully maintained illusion; underneath it several independent machines do the work.

### Common exam traps & quick MCQ facts

- Distributed OS = many computers, **one system image**.
- **Transparency** is its most important goal.
- Loosely coupled = distributed; tightly coupled = parallel/multiprocessor.
- Nodes **do not share memory** or a clock.
- Failure of one node does not stop the whole system (fault tolerance).
- Communication is by **message passing / RPC**.
- Cloud computing and HDFS are modern examples.
- Network OS vs distributed OS: in a network OS the user knows about different machines.
- Disadvantage: heavy dependence on the network.

### How exam questions on this topic look

- **"What is a distributed OS? Features?"**: definition, features list, example.
- **"Distributed vs parallel (or network) OS"**: use the comparison tables.
- **"Advantages / disadvantages"**: lists above.
- **"What is transparency?"**: hiding location, migration, replication, failures from users.
- **"Give applications"**: cloud, HDFS, CDN, banking.

*Source (GfG): What is a Distributed Operating System? — https://www.geeksforgeeks.org/operating-systems/what-is-a-distributed-operating-system/ ; examples marked (not from GfG) added from general knowledge*

## Mobile Operating Systems (Android & iOS) (0, 0)

Since this bank already asks general "types of OS" and Windows-specific questions, mobile operating systems — which every candidate uses daily — are a plausible, practical topic.

### What is a mobile OS?

A **mobile operating system** runs on smartphones, tablets and wearables. It manages touch screen, battery, sensors (GPS, accelerometer), camera, mobile network, Wi-Fi/Bluetooth and apps downloaded from an app store. It is lightweight and power-saving compared with a desktop OS.

| Mobile OS | Company | Note |
|---|---|---|
| Android | Google (with Open Handset Alliance) | Most used worldwide; Linux-based; open source |
| iOS | Apple | iPhone only; closed; based on Darwin |
| HarmonyOS | Huawei | Newer, own ecosystem (not from GfG) |
| Windows Phone, BlackBerry OS, Symbian, Bada, Tizen | Various | Old or niche, mostly discontinued (not from GfG) |

### Android architecture (5 layers)

```
Applications          : pre-installed (contacts, camera, gallery) + Play Store apps
Application Framework : Activity Manager, Notification Manager, Package Manager,
                        Window Manager, Content Providers, View System
Android Runtime       : core libraries + Dalvik VM; from Android 5.0 ART compiles
                        bytecode ahead-of-time to native code
Platform Libraries    : Media, Surface Manager, OpenGL/SGL, SQLite, FreeType, WebKit, SSL
Linux Kernel          : drivers (display, camera, Bluetooth, audio), memory and process
                        management, networking, security
```
(The Hardware Abstraction Layer, HAL, sits between the kernel drivers and the upper layers and gives a standard hardware interface - a standard modern-Android fact.)

![Android architecture layers listed from the top down: Applications, Application Framework, Android Runtime, Platform Libraries and Linux Kernel](images/android-architecture.webp)

*Five layers, top to bottom. **Applications** — the apps the user sees, including the built-in ones (dialer, contacts, browser). **Application Framework** — the Java APIs apps are written against: Activity Manager, Content Providers, Notification Manager, View System. **Android Runtime** — the **ART** virtual machine (which replaced Dalvik) plus the core Java libraries; ART uses **AOT compilation** where Dalvik used JIT. **Platform Libraries** — native C/C++ libraries such as SQLite, OpenGL, WebKit and the media framework. **Linux Kernel** at the bottom — the foundation providing process and memory management, security, and the **device drivers**; this is why Android is described as Linux-based. (The original diagram spells "Architecture" and "Kernel" incorrectly.) (Diagram: GeeksforGeeks, "Android Architecture".)*

**Android app basics**: written in Java/Kotlin; compiled to bytecode; runs in ART; app components are **Activity** (a screen), **Service** (background work), **Broadcast Receiver**, **Content Provider**; apps are packaged as **APK** (or AAB) files; **Intent** is the message used to start components and talk to other apps; permissions are declared in `AndroidManifest.xml`.

### iOS architecture (4 layers)

```
Cocoa Touch (application layer) : UI, touch and motion events, gestures (UIKit, MapKit,
                                   GameKit, EventKit, PushKit)
Media layer                      : graphics, audio, video (Core Graphics, Core Animation,
                                   AV Kit, OpenAL, Core Image, GL Kit)
Core Services layer              : Foundation, Core Data, Core Location, Core Motion, Cloud Kit,
                                   HealthKit, HomeKit, StoreKit, Address Book
Core OS layer (lowest)           : 64-bit support, Bluetooth, security, accelerate frameworks;
                                   built on the Darwin (BSD-based, hybrid) kernel
```
Layers do not talk to hardware directly; each uses the layer below via frameworks.

**iOS layers, top (closest to the app) to bottom (closest to the hardware):**

| Layer | Provides |
|---|---|
| **Cocoa Touch** | **UI framework**, touch and gesture handling, notifications |
| **Media** | graphics, audio, video, animation |
| **Core Services** | networking, **SQLite**, location, iCloud, foundation data types |
| **Core OS** | the **Darwin (XNU) kernel**, drivers, security, power, low-level file system |

| | **Android** | **iOS** |
|---|---|---|
| Kernel | **Linux** | **Darwin / XNU** (Unix-based) |
| Source | **open source (AOSP)** | **closed source** |
| Language | **Java / Kotlin** | **Swift / Objective-C** |
| Runtime | **ART** (Android Runtime; was Dalvik) | compiled native |
| App format | **.apk** | **.ipa** |
| Store | Play Store — plus **sideloading allowed** | App Store only |
| Hardware | **many manufacturers** | **Apple only** |

**The architectural consequence of that last row** is worth stating: because Apple controls
both hardware and software, iOS can be **tightly optimised for a few devices**; Android must
run on thousands of different devices, which is the cause of **fragmentation** and of slower
update rollout.

**Android's own layers** are the mirror question: **Linux kernel → HAL → native libraries +
Android Runtime (ART) → application framework → applications**. Both systems use the same
security model at bottom: **each app runs sandboxed as its own user, with permissions**.

**iOS features**: strong security, smooth multitasking, gesture controls (swipe, tap, pinch), Safari browser, Siri, tight hardware-software integration, apps written in **Swift** or Objective-C using Xcode; apps installed from the **App Store** only (unless jailbroken).

### Android vs iOS

| Point | Android | iOS |
|---|---|---|
| Developer | Google & Open Handset Alliance | Apple Inc. |
| First release | 2008 (Android 1.0) | 2007 (iPhone OS 1) |
| Kernel | Linux-based (modified for ARM mobiles) | Hybrid (Darwin, BSD-based) |
| Source model | Open source (Apache 2.0, GPLv2) | Proprietary (with some open parts) |
| Devices | Many manufacturers (Samsung, Xiaomi...) | Apple devices only |
| App languages | Java, Kotlin (C/C++ native) | Swift, Objective-C |
| App store | Google Play plus third-party stores allowed | Apple App Store (third-party blocked, region rules may change - verify) |
| Customisation | High | Limited |
| Voice assistant | Google Assistant | Siri |
| Default browser | Chrome | Safari |
| File transfer | Easier | Harder |
| Security | Open, variable across makers | More restricted, generally seen as more secure |
| Cost | Wide price range, cheaper phones | Higher cost |

### Advantages and disadvantages

**Android**: + open, customisable, many price ranges, many languages, easy file transfer. - fragmentation (many versions/devices), slower updates on some phones, more malware exposure.
**iOS**: + security, smooth UI, fast updates, business-friendly, good hardware-software integration. - expensive, limited flexibility, only Apple devices, battery decline over time.

### Rooting and jailbreaking

- **Rooting** (Android) and **jailbreaking** (iOS) = gaining administrator access to remove vendor limits. They void warranty and weaken security (not from GfG).

### Common exam traps & quick MCQ facts

- Android = **Linux kernel**; iOS = **Darwin/BSD (Unix-like)** kernel.
- Android developer: **Google**; iOS: **Apple**.
- Android release **2008**; iOS release **2007**.
- Android layers: Applications, Framework, Runtime (and libraries), Linux Kernel.
- iOS layers (top to bottom): **Cocoa Touch, Media, Core Services, Core OS**.
- Android apps: **Java/Kotlin**; iOS apps: **Swift/Objective-C**.
- Android runtime: Dalvik, replaced by **ART** from Android 5.0 (Lollipop).
- Android package file: **.apk**; iOS package file: **.ipa** (not from GfG).
- Cocoa Touch = top application/UI layer of iOS.
- Android is the most widely used mobile OS; iOS is second.

### How exam questions on this topic look

- **"Explain Android architecture"**: draw the layer diagram and list each layer's content.
- **"Explain iOS architecture"**: four layers with example frameworks.
- **"Android vs iOS"**: comparison table.
- **"Name mobile OSs"**: Android, iOS, HarmonyOS, etc.
- **"Which kernel does Android use?"**: Linux.

*Source (GfG): Android Architecture, Architecture of IOS Operating System, Difference between iOS and Android — https://www.geeksforgeeks.org/android/android-architecture/, https://www.geeksforgeeks.org/operating-systems/architecture-of-ios-operating-system/, https://www.geeksforgeeks.org/operating-systems/difference-between-ios-and-android/ ; items marked (not from GfG) or (verify) added from general knowledge*

## System Calls & Interrupts (0, 0)

Since this bank's Deadlock and Process Synchronization topics already mention system calls in passing, a dedicated question on system calls and interrupts is a plausible next step.

### User mode vs kernel mode

- **User mode**: normal programs run here with restricted rights; they cannot touch hardware or other processes' memory directly.
- **Kernel mode (supervisor mode)**: the OS kernel runs here with full rights.
- A **mode bit** in the CPU tells which mode is active (commonly 0 = kernel, 1 = user).
- This split keeps the system stable and secure: a buggy app cannot crash the whole machine.

### System calls

A **system call** is the controlled entry point (an interface) through which a user program asks the kernel for a privileged service - reading a file, allocating memory, creating a process. User programs cannot access hardware or critical OS resources directly.

```
How a system call works:
 1. User program calls a library function (e.g. printf, fopen, fork)
 2. The library places the system-call NUMBER and arguments in registers
 3. A special instruction (syscall / int 0x80 / trap) switches the CPU to KERNEL mode
 4. Kernel looks up the call number in the system-call table and runs the service
 5. Kernel puts the result in a register and returns to USER mode
 6. The program continues with the result
```
Important: a system call is a **mode switch** (user -> kernel), and does **not always** cause a full process context switch.

Examples: `fopen()` internally uses `open()`; `printf()` ends in `write()`; `fork()` and `exec()` create/run processes.

### The five (six) categories of system calls

| Category | Purpose | Example calls (Linux/Windows) |
|---|---|---|
| Process control | Create, run, wait, end processes | fork, exec, wait, exit, abort / CreateProcess, ExitProcess |
| File management | Create, open, read, write, close, delete files | open, read, write, close, unlink / CreateFile, ReadFile |
| Device management | Request/release devices, read/write, ioctl | ioctl, read, write / SetConsoleMode |
| Information maintenance | Get/set time, date, system data, process attributes | getpid, time, alarm, sleep / GetCurrentProcessId |
| Communication (IPC) | Pipes, message queues, shared memory, sockets | pipe, shmget, mmap, socket / CreatePipe |
| Protection | Permissions and access control | chmod, chown, umask / SetFileSecurity |

(GfG lists five: file system, process control, memory management, IPC, device management.)

### API vs system call

An **API** (e.g. the C library, POSIX, Win32) is the function set the programmer calls; the API function usually calls the real **system call** inside. The programmer rarely calls system calls directly.

### Small C example (Linux)

```c
#include <unistd.h>
int main() {
    write(1, "Hello\n", 6);   // system call: file descriptor 1 = screen
    return 0;
}
```
Line by line: `write` asks the kernel to send 6 bytes to file descriptor 1 (standard output). Output: `Hello`.

### Interrupts

An **interrupt** is a signal from hardware or software demanding immediate CPU attention. The CPU pauses its current work, runs special code called the **Interrupt Service Routine (ISR / interrupt handler)**, then resumes. The CPU normally **finishes the current instruction** first.

Analogy: you are reading; the phone rings; you put a bookmark, answer, then continue from the bookmark.

| Type | Raised by | Example |
|---|---|---|
| Hardware interrupt | A device, through the **IRQ** line and interrupt controller | Keyboard key, disk transfer complete, timer tick, network packet |
| Software interrupt (trap / exception) | A program instruction or error | System call, divide by zero, page fault, invalid memory access |

More hardware categories: **maskable** (can be disabled with the interrupt mask; INTR) vs **non-maskable (NMI)** (cannot be ignored, e.g. power failure, memory error); **spurious** (ghost) interrupts with no real source.

### Interrupt handling steps

```
1. Device (or program) raises the interrupt
2. CPU finishes the current instruction and acknowledges the interrupt
3. CPU SAVES the state (program counter, registers) on the stack
4. CPU finds the handler address in the INTERRUPT VECTOR TABLE
5. Control jumps to the ISR in kernel space; the ISR does the work
6. Saved state is RESTORED
7. CPU returns to the interrupted program (return from interrupt)
```

![System call diagram showing a user program in user mode making a request that traps into kernel mode, where the operating system executes the service and then returns the result to the user program](images/system-call.webp)

*The key event here is the **mode switch**. A user program runs in **user mode** and cannot touch hardware; when it needs a service it issues a **system call**, which causes a **trap** — a software interrupt — and the CPU switches to **kernel mode** to run the handler. When the kernel finishes it switches back and returns the result. A **hardware interrupt (IRQ)** works the same way but is triggered **externally by a device** rather than by the program: the CPU **saves its state**, looks up the **interrupt vector table** to find the right **ISR (Interrupt Service Routine)**, runs it, then restores the state and resumes exactly where it left off. The three causes of a switch into the kernel are worth naming: **interrupt** (device), **trap/system call** (deliberate request) and **exception** (an error such as divide-by-zero). The main system-call categories are **process control, file management, device management, information maintenance and communication**. (Diagram: GeeksforGeeks, "Introduction of System Call".)*

### Handling many devices

- **Polling**: check devices one by one; simple but slow.
- **Vectored interrupt**: the device sends a code identifying itself (the ISR address), so the CPU jumps straight to it.
- **Interrupt nesting**: higher-priority interrupts can interrupt a running lower-priority ISR.
- **Priority schemes**: fixed, dynamic, vectored, priority masking, round-robin.
- **Triggering**: **level-triggered** (signal held at active level) vs **edge-triggered** (signal change - rising/falling edge).

**Interrupt latency** = time from the occurrence of the interrupt to the start of its ISR. Lower is better (very important in real-time systems).

### Interrupt vs system call vs trap

| Point | Interrupt | System call |
|---|---|---|
| Triggered by | Hardware device, or CPU/error (trap) | A running program, deliberately |
| Purpose | React to an EVENT | REQUEST an OS service |
| Timing | Asynchronous - any moment | Synchronous - when code calls it |
| Mode change | Yes, to kernel | Yes, to kernel (via trap) |
| Example | Key press, timer | fork(), read() |

A **trap** is a synchronous software interrupt (system call, error); an **exception** is a trap caused by an error such as divide-by-zero or page fault.

### Why interrupts are useful

Real-time responsiveness, better than polling (CPU is not wasted checking), supports multitasking (timer interrupt drives time slicing/preemption), overlaps CPU work with I/O.

### Common exam traps & quick MCQ facts

- A system call switches **user mode -> kernel mode**.
- System calls are implemented with a **software interrupt (trap)**.
- `fork()` creates a new process; `exec()` replaces a process's image; `wait()` waits for a child.
- IRQ = Interrupt Request; ISR = Interrupt Service Routine.
- Interrupt vector table stores **ISR addresses**.
- The CPU saves the **program counter and registers** before running the ISR.
- NMI cannot be masked.
- Timer interrupt makes **preemptive scheduling** possible.
- Interrupt latency = delay until the ISR starts.
- Division by zero and page fault are **software interrupts (traps/exceptions)**.
- Polling vs interrupt: interrupt is more efficient.

### How exam questions on this topic look

- **"What is a system call? Types? Example"**: definition, steps, category table, `fork/exec/read/write`.
- **"Interrupt vs system call (or trap)"**: comparison table.
- **"How are interrupts handled?"**: the 7 steps with diagram.
- **"Types of interrupts"**: hardware (maskable, non-maskable, spurious) and software.
- **"Why dual mode operation?"**: protection of OS and hardware.

*Source (GfG): Introduction of System Call, Interrupt In Operating System, Traps and System Calls — https://www.geeksforgeeks.org/operating-systems/introduction-of-system-call/, https://www.geeksforgeeks.org/operating-systems/interrupts/ ; call-category table with Windows names and NMI details are (not from GfG)*

## Virtualization & Hypervisors (0, 0)

Since virtual memory and RAID are already covered in this bank, virtualization — running one or more complete "virtual computers" on top of real hardware — is a plausible, increasingly common topic, because cloud computing is now standard.

### What is virtualization?

**Virtualization** creates multiple simulated environments (**virtual machines, VMs**) from a single physical computer, using a software layer called a **hypervisor**. Each VM behaves like an independent computer with its own virtual CPU, memory, disk and network card, and runs its own OS, while all of them share the same physical hardware.

Analogy: one big house (the server) divided into several flats (VMs). Each family locks its own door, but all use the same building.

### Three main parts

| Part | Meaning |
|---|---|
| Host (physical hardware) | The real server with CPU, RAM, storage, network |
| Hypervisor (VMM - Virtual Machine Monitor) | Software that creates VMs and gives them slices of the hardware |
| Guest (VM) | A software computer with its own OS and applications |

### What a hypervisor does

- Creates, starts, pauses, snapshots and deletes VMs.
- **Allocates** CPU, memory, storage and network to each VM and **isolates** them so one VM's crash or attack does not affect another.
- Gives each guest OS the illusion that it owns the hardware (**hardware abstraction**).

### Type 1 vs Type 2 hypervisors

```
Type 1 (bare-metal / native): runs DIRECTLY on the hardware, no host OS beneath it.
   Examples: VMware ESXi, Microsoft Hyper-V, Citrix XenServer / Xen, KVM
   Used by: enterprise data centres, cloud providers (AWS, Azure)

Type 2 (hosted): runs AS AN APPLICATION on top of a normal host OS.
   Examples: Oracle VirtualBox, VMware Workstation/Player, Parallels Desktop
   Used by: personal desktops, development, testing, malware analysis
```

| Point | Type 1 | Type 2 |
|---|---|---|
| Runs on | Bare hardware | A host operating system |
| Performance | Higher (direct hardware access) | Lower (extra OS layer) |
| Security | Stronger (small attack surface) | Depends on host OS; a compromised host affects guests |
| Setup | Complex, dedicated machine | Easy - install like an app |
| Typical use | Data centres, cloud | Personal dev/test |

![Type 1 bare-metal virtualization: three guest VMs each with their own application and guest OS run on a hypervisor which sits directly on the physical hardware of CPU, RAM and storage](images/hypervisor-type1-gfg.webp)

*The **hypervisor (VMM)** lets one physical machine run several complete operating systems at once: it **allocates the real CPU, RAM and disk among the guests and keeps them isolated**, so a crash or a compromise in one guest cannot reach another. Each VM carries its **own full guest OS**, which is why VMs are heavy — gigabytes in size, tens of seconds to boot.

| | **Type 1 (bare-metal)** | **Type 2 (hosted)** |
|---|---|---|
| Runs on | **the hardware directly** (shown here) | **on top of a host OS** |
| Performance | **better** — no host OS in the path | lower |
| Used in | **data centres and cloud providers** | desktops, testing, learning |
| Examples | **VMware ESXi, Microsoft Hyper-V, Xen, KVM** | **VirtualBox, VMware Workstation** |

**Containers are the lighter alternative**, and the contrast is examined: a container packages only the **application and its libraries** and **shares the host kernel**, so it is **MBs rather than GBs** and starts in **seconds rather than minutes** — but it gives **weaker isolation** and **cannot run a different OS kernel**. The trade-off in one line: **isolation (VMs) versus density and speed (containers)**. (Diagram: GeeksforGeeks, "Virtualization in Cloud Computing and Types".)*
The one difference that matters most: is there a full host OS between the hypervisor and the real hardware?

### Types of virtualization

- By technique: **Full virtualization** (complete hardware simulated, guest OS unmodified), **Partial virtualization** (only part of the hardware simulated), **Paravirtualization** (guest OS is modified to cooperate with the hypervisor - faster; Xen).
- By what is virtualized: **Server/hardware** virtualization, **storage** virtualization, **network** virtualization (VLAN, SDN), **desktop** virtualization (VDI), **application** virtualization, **OS-level** virtualization (containers - see the Containerization topic).
- Hardware support: Intel **VT-x** and AMD **AMD-V** make virtualization faster and must usually be enabled in BIOS/UEFI (not from GfG).

### Benefits (why organisations use it)

1. **Server consolidation** - many VMs on one server cut hardware, power and space costs.
2. **Isolation** - a failure or virus in one VM stays inside it.
3. **Live migration** - move a running VM between hosts with no downtime.
4. **Snapshots** - save a VM's state for backup/testing and roll back.
5. **Disaster recovery** - replicate VMs to another data centre.
6. **Resource allocation** - dynamic CPU/RAM changes, easy scaling.
7. **Dev/test sandbox** - try software safely.
8. **Cross-platform** - Windows and Linux on the same machine.
9. **Green computing** - less energy.

### Disadvantages

- A hypervisor/host failure affects **all** VMs on it (single point of failure).
- Some **performance overhead** versus bare hardware.
- Needs a powerful host with plenty of RAM, and skilled administration.
- **VM sprawl** and licensing complexity (not from GfG).

### VM vs container (preview)

A VM includes a **whole guest OS** (GBs, minutes to start); a container shares the host kernel (MBs, seconds). VMs give stronger isolation.

### Evolution (brief)

1970s-80s: mainframes (IBM VM/370, CP/CMS). 1990s-2000s: x86 virtualization (VMware, Xen). 2010s-now: cloud and containers (Docker, Kubernetes), open-source KVM and Xen.

### Major vendors

VMware (vSphere/ESXi), Microsoft (Hyper-V), Red Hat/IBM (RHV, KVM), Citrix (XenServer), Oracle (VirtualBox, VM Server), Nutanix (AHV).

### Common exam traps & quick MCQ facts

- Hypervisor = **VMM (Virtual Machine Monitor)**.
- Type 1 = **bare metal**; Type 2 = **hosted**.
- ESXi, Hyper-V, Xen, KVM = Type 1; VirtualBox, VMware Workstation = Type 2.
- Virtualization is the base technology of **cloud computing**.
- A VM has its own OS; host and guest are different terms.
- Live migration = moving a running VM with no downtime.
- A snapshot saves the VM's memory, disk and device state.
- Paravirtualization needs a **modified guest OS**.
- Virtualization lowers hardware cost via consolidation.
- Type 1 performs better and is more secure than Type 2.

### How exam questions on this topic look

- **"What is virtualization / hypervisor?"**: definition, 3 components, analogy.
- **"Type 1 vs Type 2"**: comparison table + examples.
- **"Benefits and drawbacks"**: lists above.
- **"VM vs container"**: preview above (full comparison in Containerization).
- **"Which one is bare-metal?"**: ESXi, Hyper-V, Xen, KVM.

*Source (GfG): What is a Hypervisor?, Virtualization in Cloud Computing and Types — https://www.geeksforgeeks.org/cloud-computing/what-is-a-hypervisor/, https://www.geeksforgeeks.org/cloud-computing/virtualization-cloud-computing-types/ ; the VT-x note is (not from GfG)*

## Containerization (Docker & Containers) (0, 0)

Since virtualization is covered in this bank, **containerization** - the lighter-weight modern alternative - is a natural companion topic, especially because Docker is standard in software deployment.

### What is containerization?

**Containerization** is **OS-level virtualization**: it packages an application together with everything it needs (code, libraries, dependencies, configuration) into an isolated unit called a **container**. All containers on a host **share the host operating system's kernel**, but each one has its own isolated user space.

Analogy: a shipping container. It holds any cargo, looks the same to every ship, truck or crane, so it moves anywhere unchanged. A software container moves from a developer laptop to a test server to the cloud and works the same.

**Problem it solves**: "It works on my machine!" - differences in libraries/versions between machines break software. A container carries its own environment.

### How isolation works (Linux)

- **Namespaces**: give each container its own view of processes (PID), network, file system, users, hostname.
- **cgroups (control groups)**: limit and account CPU, memory and I/O per container (namespaces/cgroups: core Linux features, not from GfG beyond "namespaces and resource limits").

### Containers vs virtual machines

```
Virtual Machine : each VM runs its OWN full OS on a hypervisor.
                  Strong isolation, but heavy (GBs, boot in minutes)
Container       : shares the HOST kernel, each app isolated in its own user space.
                  Light (MBs, starts in milliseconds to seconds), slightly weaker isolation
```
```
VM boot       : BIOS -> Bootloader -> full Kernel -> Services -> App   (minutes)
Container     : engine asks the ALREADY-RUNNING host kernel "start this process" (fast)
```

| Point | Virtual Machine | Container (Docker) |
|---|---|---|
| Virtualizes | Hardware | Operating system |
| Contains | Full guest OS + app | App + libraries only |
| Size | Gigabytes | Megabytes |
| Startup | Minutes | Milliseconds / seconds |
| Isolation | Full (separate OS) | Moderate (shared kernel) |
| Density per host | Few | Many |
| Portability | Lower (hypervisor-specific) | High (runs anywhere Docker is installed) |
| Resource use | Higher | Efficient |
| Best for | Different OSes, strong isolation, legacy apps, malware analysis | Microservices, CI/CD, fast deployment |
| Host OS | Any | Mostly Linux-based containers (Windows/Mac run them via a small VM or WSL2) |

![Side-by-side stack comparison. Virtual Machines: Infrastructure, then Host OS, then Hypervisor, then three stacks each containing a Guest OS, Bins/Lib and an App. Containers: Infrastructure, then OS, then Docking (Docker) Engine, then three stacks each containing only Bins/Lib and an App](images/vm-vs-container.png)

*Compare the two towers and one row is the whole answer: **the VM side has a Guest OS in every stack; the container side has none**. Containers **share the host kernel** through the container engine and package only the application plus its libraries, which is why they are **megabytes and start in seconds**, while a VM carries a full operating system and is **gigabytes and starts in minutes**. The trade-off is **isolation**: a hypervisor gives each VM genuinely separate hardware-level isolation and lets you run a **different OS** in each, whereas containers share one kernel, so a kernel-level compromise reaches them all and you **cannot run Windows containers on a Linux kernel**. Rule of thumb: **containers for density and speed, VMs when you need strong isolation or a different OS**. (Diagram: GeeksforGeeks, "Difference between Virtual Machines and Containers".)*
All containers share ONE kernel - that is exactly why they are lighter than VMs, each of which needs its own OS.

### Docker

**Docker** is the most popular containerization platform. It makes it easy to create, deploy and run applications using containers.

**Architecture (client-server):**
1. **Docker Client** - the command-line tool where you type `docker ...`.
2. **Docker Daemon (dockerd)** - background service that builds, runs and distributes containers.
3. **Docker Registry** - stores images (e.g. **Docker Hub**).

`docker build` -> client asks daemon -> daemon creates an **image**. `docker run` -> daemon starts a **container**.

### Key Docker terms

| Term | Meaning |
|---|---|
| Image | Read-only template with app code, libraries, tools; built in **layers**; immutable (to fix a bug, change the Dockerfile and rebuild) |
| Container | A **running instance** of an image; has a thin writable layer that disappears when the container is deleted |
| Dockerfile | Text file of instructions to build an image (FROM, RUN, COPY, CMD) |
| Registry / Docker Hub | Online store of images |
| Volume | Storage that outlives a container (persistent data) (not from GfG) |
| Docker Compose | Tool to run multi-container apps from a `docker-compose.yml` file |

**Sample Dockerfile:**
```
FROM python:3.11          # base image (the starting layer)
COPY app.py /app/app.py   # copy code into the image
RUN pip install flask     # run a command at build time (new layer)
CMD ["python", "/app/app.py"]   # default command when a container starts
```
Every instruction creates a new layer, read top to bottom.

### Essential Docker commands

| Command | Meaning |
|---|---|
| `docker build -t app:v1 .` | Build an image from the Dockerfile in the current folder |
| `docker pull nginx` | Download an image |
| `docker run -d -p 80:80 nginx` | Run a container in background (`-d`) mapping host port 80 to container port 80 |
| `docker ps` | List running containers (`-a` for all) |
| `docker images` | List images |
| `docker stop ID` / `docker rm ID` | Stop / delete a container |
| `docker rmi IMAGE` | Delete an image |
| `docker logs ID` | Show container output |
| `docker exec -it ID bash` | Open a shell inside a running container |

### Docker networks

- **Bridge** (default, one host), **Host** (shares the host network stack, high performance), **None** (no network, high security/offline jobs), **Overlay** (multi-host, Swarm/Kubernetes).
- Port mapping `8000:80` = host port 8000 -> container port 80.

### Orchestration

Running hundreds of containers needs automation for scaling, healing and load balancing: **Kubernetes** (most popular), Docker Swarm (not from GfG).

### Advantages and disadvantages

**Advantages**: speed; portability; scalability; high density; consistent environments; ideal for microservices and CI/CD; easy image replication.
**Disadvantages**: weaker isolation (shared kernel - a kernel flaw affects all); containers for another OS kernel need extra layers; persistent data needs volumes; security misconfiguration risk (not from GfG).

### Common exam traps & quick MCQ facts

- Container shares the **host kernel**; VM has its **own guest OS**.
- Containers start in **milliseconds/seconds**; VMs in **minutes**.
- Container size: **MB**; VM size: **GB**.
- **Image** = read-only template; **container** = running instance of an image.
- **Dockerfile** builds an image; **docker-compose.yml** runs multi-container apps.
- Docker Hub = public **registry**.
- Docker daemon = `dockerd`.
- Default network = **bridge**.
- Containers use **namespaces** (isolation) and **cgroups** (limits).
- Kubernetes = container **orchestration**.
- Docker runs best on **Linux**.

### How exam questions on this topic look

- **"Container vs VM"**: use the comparison table and diagrams.
- **"What is Docker? Its architecture?"**: define, show client-daemon-registry.
- **"Image vs container"**: template vs running instance.
- **"Why are containers lightweight/fast?"**: shared kernel, no guest OS boot.
- **"Advantages of Docker"**: speed, portability, scalability, density.

*Source (GfG): Containerization Using Docker, How Is Docker Different From A Virtual Machine? — https://www.geeksforgeeks.org/blogs/containerization-using-docker/, https://www.geeksforgeeks.org/devops/how-is-docker-different-from-a-virtual-machine/, https://www.geeksforgeeks.org/operating-systems/difference-between-virtual-machines-and-containers/ ; items marked (not from GfG) added from general knowledge*

## OS Security & Access Control (0, 0)

Given this bank's heavy focus on Linux file permissions (chmod, chown, the owner/group/others model), a dedicated question on the broader OS security and access-control concepts behind those commands is a plausible next step.

### Security vs protection

- **Protection** = a mechanism that **controls the access of programs, processes or users to the resources** defined by a computer system (an *internal* matter: who inside the system may use what).
- **Security** = measures that prevent unauthorised use of resources and interference from **outside** as well as inside.
- **Need for protection**: stop unauthorised access; make sure programs use resources according to policy; improve reliability by catching errors early.
- Good design **separates mechanism from policy**: the mechanism (how) stays fixed, the policy (what is allowed) can change.

### Goals of security (CIA)

| Goal | Meaning |
|---|---|
| Confidentiality / secrecy | Only authorised users can read the data |
| Integrity | Only authorised users can change vital files and resources |
| Availability | Authorised users can always use the resources; no one hogs them (denial of service is an attack on this) |

### Authentication vs authorization

```
Authentication : verifying WHO you are  (password, PIN, biometric, smart card, OTP)
Authorization  : deciding WHAT you may do after your identity is confirmed
                 (read this file? install software?)
Accounting/Auditing : logging WHAT you did (for later checking)
```
**Authentication factors**: something you **know** (password), something you **have** (token, phone, smart card), something you **are** (fingerprint, face). **Multi-factor authentication (MFA)** combines two or more.

| Step | Question | Mechanism |
|---|---|---|
| **1. Authentication** | **Who are you?** | password, **biometrics**, smart card, **OTP / MFA** |
| **2. Authorization** | **What are you allowed to do?** | permissions, **ACLs**, capability lists, roles |
| **3. Access** | the operation proceeds | the file opens, the command runs |
| **4. Auditing** | **What did you do?** | logs — which is what makes **non-repudiation** possible |

**Keeping the first two apart is the single most asked point: authentication proves
identity, authorization grants permission — and authorization only ever happens after
authentication succeeds.** Logging in correctly and then being refused a file is
**authorization** failing, not authentication.

**Unix/Linux permissions** are the standard worked example: **rwx for owner, group and
others**, written numerically as **r=4, w=2, x=1** — so **chmod 755** gives the owner
**rwx (7)** and group and others **r-x (5)**. For a **directory**, `x` means permission to
**enter** it, not to execute it.

**Access control models** worth naming: **DAC** (the owner decides — standard file
permissions), **MAC** (the **system** enforces labels, used in military and SELinux),
**RBAC** (permissions attached to **roles**, the usual enterprise model) and **ABAC**
(decided from attributes and context).

**The principle of least privilege** underlies all of it: every user and process should
hold **only the permissions it actually needs**, which limits the damage when an account is
compromised. The hardware support for this is **user mode vs kernel mode**, which stops an
application executing privileged instructions directly.
They are always separate steps, even if both happen at one login prompt.

### Access control models

```
DAC  (Discretionary Access Control) : the resource OWNER decides who gets access.
     Linux chmod/chown and Windows file sharing work this way.
MAC  (Mandatory Access Control)     : a SYSTEM-WIDE policy decides; even the owner cannot
     override it. Uses labels/clearance levels. Example: SELinux, military systems.
RBAC (Role-Based Access Control)    : permissions go to ROLES (Manager, Teller);
     users get access by being given a role.
ABAC (Attribute-Based Access Control): access depends on ATTRIBUTES of user/resource/context
     (department, time of day, location).
```

| Model | Who decides | Typical use |
|---|---|---|
| DAC | Resource owner | Everyday Linux/Windows files |
| MAC | Fixed system policy | High-security systems (SELinux) |
| RBAC | Role assignment | Banks, enterprises |
| ABAC | Attributes and rules | Cloud, fine-grained policies |

### Access matrix, ACL and capabilities

An **access matrix** has rows = domains (users/processes) and columns = objects (files, printers); each cell lists rights.

```
              File1     File2     Printer
User A        read      read,write   -
User B        -         read         print
User C        read,write  -          print
```
- **Access Control List (ACL)** = store the matrix **by column**: each object keeps a list of who may do what (ACL made of **ACE**s - access control entries). Windows NTFS and Linux (`getfacl`, `setfacl`) use ACLs.
- **Capability list** = store the matrix **by row**: each user holds a list of objects and rights.

### Linux file permissions as DAC (recap)

```
-rwxr-xr--   : type, then owner (rwx), group (r-x), others (r--)
r = 4, w = 2, x = 1
chmod 754 file   -> owner 7 (rwx), group 5 (r-x), others 4 (r--)
chmod u+x file   -> add execute for the owner
chown user:group file  -> change owner and group
```
Special bits: **setuid**, **setgid**, **sticky bit** (on /tmp: only the owner can delete own files). Default permissions are controlled by **umask**.

### Threats (conceptual, for defence)

| Threat | What it is | Main defence |
|---|---|---|
| Virus | Malicious code attached to executable files | Antivirus, avoid untrusted files |
| Trojan horse | Malware disguised as a legitimate program | Install only trusted software |
| Worm | Self-replicating code that spreads across networks | Patching, firewall |
| Logic bomb | Malicious code triggered by a specific event/date | Code review, monitoring |
| Ransomware | Encrypts files and demands payment | Backups, updates |
| Denial of Service (DoS) | Makes a service unavailable to legitimate users | Rate limiting, firewalls |
| Buffer overflow | Program does not check input length, so memory next to a buffer is overwritten | Input validation, safe languages, ASLR, stack canaries |
| Network intrusion | Unauthorised access via the network | **IDS/IPS**, firewall |
| Password attacks | Guessing/stealing passwords | Strong passwords, hashing, MFA, lockout |

Program threats = virus, trojan, logic bomb; system threats = worm, DoS (GfG grouping).

### Protection mechanisms and best practices

- **User authentication** (username/password, biometrics, MFA).
- **Access control** with ACLs and file permissions.
- **Encryption** of data at rest (disk encryption, BitLocker, LUKS) and in transit (TLS).
- **Firewall**: monitors and controls traffic by security rules.
- **Antivirus / anti-malware** and **IDS**.
- **Updates and patches** to close known vulnerabilities.
- **Principle of least privilege**: give only the minimum access needed.
- **Backups**, **auditing/logging**, **hashing passwords with salt**, user education.
- **Dual-mode operation** (user/kernel) and **memory protection** (base/limit registers) protect the OS from user programs.

### Advantages and disadvantages of protection

**Advantages**: keeps system secure and consistent; blocks unauthorised access and misuse; protects sensitive data; safe sharing of resources; malware prevention; compliance with regulations.
**Disadvantages**: complex to implement and manage; may slow performance; compatibility problems; false sense of security without user education; extra cost.

### Common exam traps & quick MCQ facts

- **Authentication = who are you; Authorization = what can you do.**
- **DAC = owner decides (Linux chmod); MAC = system policy (SELinux).**
- CIA triad: **Confidentiality, Integrity, Availability**.
- Principle of least privilege = minimum necessary access.
- ACL = access matrix by **column**; capability list = by **row**.
- Worm spreads **by itself**; virus needs a **host file**.
- Trojan horse looks legitimate but is malicious.
- Logic bomb is triggered by a **condition**.
- Buffer overflow = lack of **input length validation**.
- `chmod 755` = rwxr-xr-x; `chmod 644` = rw-r--r--.
- IDS monitors and alerts; firewall filters traffic.

### How exam questions on this topic look

- **"Authentication vs authorization"**: the two definitions with a login example.
- **"Types of access control / DAC, MAC, RBAC"**: model table.
- **"What is an ACL?"**: list attached to a resource of who may do what.
- **"Security threats and countermeasures"**: threat table.
- **"Explain `chmod 754`"**: owner rwx, group r-x, others r--.
- **"What is protection? Why needed?"**: definition and needs above.

*Source (GfG): Operating System Security, System Protection in Operating System — https://www.geeksforgeeks.org/operating-systems/operating-system-security/, https://www.geeksforgeeks.org/system-protection-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/protection-in-os-domain-of-protection-association-authentication/ ; access-matrix, MFA, DAC/MAC/RBAC/ABAC detail, ransomware row are (not from GfG)*

## Shell Scripting & Automation (0, 0)

Given how heavily this bank already tests individual Linux commands, a dedicated question on combining those commands into a reusable shell script is a very plausible, practical next step.

### Shell, terminal, kernel

- **Kernel**: core of the OS; manages hardware and resources.
- **Shell**: a **command interpreter** between the user and the kernel; it reads your command, interprets it and asks the kernel to run it.
- **Terminal**: the text window used to access the shell.
- **GNU utilities and libraries**: ls, cp, grep, etc. A complete Linux system = kernel + GNU utilities/libraries + management scripts + installation scripts.
- **Shell types**: **CLI** (type commands) and **GUI** (windows, mouse).
- **Common shells**: **Bash** (Bourne Again Shell, default on most Linux), **sh** (Bourne), **csh** (C shell, C-like syntax), **ksh** (Korn shell, basis of the POSIX shell), **zsh** (not from GfG).

### What is a shell script?

A **shell script** is a plain **text file** containing a sequence of shell commands, saved (usually with `.sh`) and run as one program. It automates repetitive work. It is **interpreted** - no compile step.

**Advantages**: automates repetitive tasks; reliable and consistent (same steps every time); natively supported on Unix/Linux; links commands together; ideal for administration, DevOps, monitoring, backups, cron jobs; lightweight and quick to write.
**Disadvantages**: slower than compiled programs; weak for complex logic; errors in scripts can be dangerous if run as root; portability differences between shells (not from GfG).

### Your first script: 5 steps

```
1. Create    : nano hello.sh
2. Write     : #!/bin/bash
               echo "Hello, World!"
3. Save/exit : Ctrl+O, Enter, Ctrl+X  (in nano)
4. Permission: chmod +x hello.sh
5. Run       : ./hello.sh        ->  Hello, World!
```
Without execute permission you get **"Permission denied"**. The `.sh` extension only labels the file; it does not make it executable. Avoid spaces in file names. You can also run `bash hello.sh` without the execute bit.

### Structure of a script

- **Shebang** `#!/bin/bash` - first line; names the interpreter.
- **Comments** - lines starting with `#`.
- **Commands** - run in order (`pwd`, `ls`, `echo`).
- **Variables**, **control structures** (if, case, for, while, until) and **functions**.

### Core building blocks (with line-by-line meaning)

```bash
#!/bin/bash
name="Rahim"                      # variable: NO spaces around =
echo "Hello, $name"               # $ reads the variable -> Hello, Rahim

read -p "Enter your age: " age    # read user input into 'age'

if [ "$age" -ge 18 ]; then        # conditional; -ge = greater than or equal
    echo "Adult"
else
    echo "Minor"
fi                                # fi closes the if

for f in *.txt; do                # loop over every .txt file
    echo "Processing $f"
done

greet() {                         # function definition
    echo "Hi, $1"                 # $1 = first argument
}
greet "Karim"                     # call it -> Hi, Karim
```

### Variables: global and local

```bash
total=100                    # global: usable everywhere in the script
show() {
  local value=50             # local: exists only inside the function
  echo "$total $value"
}
show
echo "$value"                # prints nothing - value is not visible here
```

### Special variables

| Variable | Meaning |
|---|---|
| `$0` | Script name |
| `$1 ... $9` | Command-line arguments |
| `$#` | Number of arguments |
| `$@` or `$*` | All arguments |
| `$?` | Exit status of the last command (0 = success) |
| `$$` | Process ID of the script |

### Decision making

- **if / elif / else / fi** (also nested).
- **case** for many fixed values:
```bash
case "$Name" in
    "Gulfam") echo "Software Engineer" ;;
    "Sahil")  echo "Writer" ;;
    *)        echo "Unknown" ;;     # default
esac                                # esac closes the case
```

### Comparison operators

| Numeric | Meaning | String | Meaning |
|---|---|---|---|
| `-eq` | equal | `==` | equal |
| `-ne` | not equal | `!=` | not equal |
| `-gt` | greater than | `-n` | not empty |
| `-ge` | greater or equal | `-z` | empty |
| `-lt` | less than | | |
| `-le` | less or equal | | |

File tests: `-e` exists, `-f` regular file, `-d` directory, `-r/-w/-x` readable/writable/executable. Always quote variables: `"$var"`.

### Loops

```bash
for i in 1 2 3; do echo "Number $i"; done        # for loop
i=1
while [ $i -le 3 ]; do echo $i; i=$((i+1)); done # while loop; $(( )) = arithmetic
```
**Worked example:** the while loop above prints 1, 2, 3 on separate lines, then stops when i becomes 4.

### Input / output and redirection

| Operator | Meaning |
|---|---|
| `>` | send stdout to a file (overwrite) |
| `>>` | append stdout to a file |
| `2>` | send stderr (errors) to a file |
| `&>` | send both stdout and stderr |
| `<` | take input from a file |
| `\|` (pipe) | send one command's output as input of the next, e.g. `ls \| wc -l` |

`cat > file` creates a file from typed text (Ctrl+D saves, Ctrl+C cancels).

### Practical example: a backup script

```bash
#!/bin/bash
src="/home/user/docs"
dest="/backup"
date=$(date +%F)                      # command substitution: today's date
mkdir -p "$dest"                      # create folder if needed
tar -czf "$dest/docs-$date.tar.gz" "$src"   # make compressed archive
echo "Backup done on $date"
```
Automate it with **cron**: `crontab -e` then `0 2 * * * /home/user/backup.sh` (runs every day at 2:00 AM; fields = minute hour day month weekday) (cron detail not from GfG).

### Making scripts permanently available

Put the script folder in `PATH`, or add `source ~/path/jump.sh` to `~/.bashrc` so functions load in every new terminal.

```bash
#!/bin/bash                 # the SHEBANG - tells the OS which interpreter to use

for f in *.txt; do          # loop over every .txt file
    echo "Backing up $f"    # $f is the variable
    cp "$f" /backup/        # quotes matter: they protect spaces in names
done
```

| Step | Command | What it does |
|---|---|---|
| 1 | write `script.sh` | a **plain text file** of shell commands |
| 2 | **`chmod +x script.sh`** | marks it **executable** — the step people forget |
| 3 | **`./script.sh`** | the shell reads and runs each line **in order** |

**The shebang `#!/bin/bash` on the first line** tells the kernel which interpreter to hand
the file to — without it the script runs under whatever shell happens to be current, which
is why a script that works for one user fails for another.

**Why automate at all:** a task done by hand is slow, and more importantly **inconsistent**
— a script does it the same way every time, can be **scheduled** (**cron** on Linux, Task
Scheduler on Windows) and leaves a record of exactly what was done.

**Essentials worth knowing:** variables (`name=value`, read as `$name` — **no spaces around
the `=`**), **`$1 $2`** for arguments and **`$0`** for the script name, **`$?`** for the
last exit status (**0 means success**), `if`/`for`/`while`, **pipes `|`** to chain commands
and **redirection `>` `>>`** to write to files. The usual tools alongside them are **grep,
sed, awk, find and cut**. The Windows equivalents are **Batch (.bat)** and the far more
capable **PowerShell (.ps1)**.
A shell script is the same commands you would type by hand, saved once and replayed on demand.

### Common exam traps & quick MCQ facts

- Shebang: `#!/bin/bash`; it must be the **first line**.
- Variable assignment has **no spaces**: `x=5` (not `x = 5`).
- Read a variable with `$x`; assign without `$`.
- `chmod +x script.sh` then `./script.sh`.
- `fi` ends if; `esac` ends case; `done` ends loops.
- Numeric comparison uses `-eq -gt -lt`; strings use `==`, `!=`.
- `$?` = exit status; 0 means success.
- `>` overwrites; `>>` appends.
- Bash = **Bourne Again Shell**, the default Linux shell.
- Scripts are **interpreted**, not compiled.
- `local` keyword limits a variable to a function.
- Comments begin with `#` (the shebang is the only special `#!` line).

### How exam questions on this topic look

- **"What is a shell script? Write one"**: define; give hello-world or an if/for example with the 5 steps to run it.
- **"What is a shell? Types?"**: interpreter between user and kernel; bash, csh, ksh, sh.
- **"Write a script to check even/odd, sum, factorial, file existence"**: use read + if/while with `-eq`, `%`, `$(( ))`, `-e`.
- **"Explain the shebang / chmod +x"**: interpreter selector / grants execute permission.
- **"Difference between `>` and `>>`"**: overwrite vs append.

*Source (GfG): Bash Scripting Fundamentals, Introduction to Linux Shell and Shell Scripting — https://www.geeksforgeeks.org/linux-unix/bash-scripting-introduction-to-bash-and-bash-scripting/, https://www.geeksforgeeks.org/linux-unix/introduction-linux-shell-shell-scripting/ ; special variables, while loop, backup/cron examples are (not from GfG)*
