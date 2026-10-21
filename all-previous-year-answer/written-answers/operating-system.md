<!-- TOC START -->
**Table of Contents** — 15 subtopics · 217 questions

- [Linux / Unix Commands & Administration (53)](#linux--unix-commands--administration-53)
- [CPU Scheduling Algorithms (27)](#cpu-scheduling-algorithms-27)
- [OS Concepts & System Software (24)](#os-concepts--system-software-24)
- [Deadlock & Resource Allocation (23)](#deadlock--resource-allocation-23)
- [Memory Management & Paging (18)](#memory-management--paging-18)
- [Virtual Memory & Page Replacement (Thrashing) (16)](#virtual-memory--page-replacement-thrashing-16)
- [Process Management & Process States (12)](#process-management--process-states-12)
- [Concurrency, Threads & Synchronization (12)](#concurrency-threads--synchronization-12)
- [File Systems & Disk Management (7)](#file-systems--disk-management-7)
- [OS Concepts & Process Management (7)](#os-concepts--process-management-7)
  - [Process States & Multithreading (3)](#process-states--multithreading-3)
  - [Hardware & Microprocessor Comparisons (3)](#hardware--microprocessor-comparisons-3)
  - [Software Engineering Challenges (1)](#software-engineering-challenges-1)
- [CPU Scheduling (6)](#cpu-scheduling-6)
- [Windows & System Administration (5)](#windows--system-administration-5)
- [Process Synchronization & Concurrency (4)](#process-synchronization--concurrency-4)
- [Deadlock & Concurrency Control (2)](#deadlock--concurrency-control-2)
- [Linux, Shell & System Commands (1)](#linux-shell--system-commands-1)

<!-- TOC END -->

---

## Linux / Unix Commands & Administration (53)

1. **Write Linux command:** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
   (a) Give a file Read Write and Execute permission.
   (b) IP address show.
   (c) Delete all files in a folder.
   (d) Show partition.

* **(a) Displays real-time system statistics, including CPU usage, memory usage, running processes, and system load.**
   * **(b) Searches for a specified pattern in a file or output.**
   * **(c) Shows disk usage for all mounted file systems.**
   * **(d) Displays information about system memory (RAM and swap).** *[BCIC Assistant Programmer 14.02.2025 compact it 1325 (ET: BUET)]*

   Answer: (a) Real-time system statistics — CPU, memory, processes, load
   ```bash
      top                    # the classic real-time process viewer
      htop                   # a friendlier colour version, if installed
   ```
   ```
      top - 14:32:01 up 5 days,  3:12,  2 users,  load average: 0.52, 0.58, 0.59
      Tasks: 245 total,   1 running, 244 sleeping
      %Cpu(s):  4.2 us,  1.1 sy,  0.0 ni, 94.5 id
      MiB Mem :  15852.0 total,   4210.5 free,   6120.3 used
   ```
   - Press `q` to quit, `k` to kill a process, `M` to sort by memory and `P` to sort by CPU.

   (b) Search for a pattern in a file or in output
   ```bash
      grep "pattern" filename
      grep -i "pattern" filename       # ignore case
      grep -r "pattern" /path          # search recursively
      grep -n "pattern" filename       # show line numbers
      grep -v "pattern" filename       # INVERT - lines NOT matching
      grep -c "pattern" filename       # count matching lines

      ps aux | grep httpd              # searching the output of another command
   ```

   (c) Disk usage for all mounted file systems
   ```bash
      df -h                   # human readable : G, M, K
      df -Th                  # also shows the filesystem TYPE
      df -i                   # inode usage instead of blocks
   ```
   ```
      Filesystem      Size  Used Avail Use% Mounted on
      /dev/sda2       100G   45G   50G  48% /
      /dev/sda3       399G  120G  259G  32% /home
      tmpfs           7.8G  1.2M  7.8G   1% /run
   ```
   - Do not confuse `df` with `du`: `df` reports `filesystem` usage, while `du` reports the size of `directories`.

   (d) System memory — RAM and swap
   ```bash
      free -h                 # human readable
      free -m                 # in megabytes
      free -g                 # in gigabytes
      cat /proc/meminfo       # the kernel's detailed view
      vmstat                  # memory plus CPU and I/O statistics
   ```
   ```
                     total        used        free      shared  buff/cache   available
      Mem:            15Gi       6.0Gi       4.1Gi       1.2Gi       5.4Gi       8.0Gi
      Swap:          2.0Gi          0B       2.0Gi
   ```

   Summary

   | Requirement | Command |
   |---|---|
   | (a) Real-time CPU, memory, processes, load | `top` (or `htop`) |
   | (b) Search a pattern | `grep "pattern" file` |
   | (c) Disk usage of all filesystems | `df -h` |
   | (d) RAM and swap information | `free -h` |

   - Related monitoring commands worth naming: `uptime` for the load average alone, `iostat` for disk I/O, `netstat` or `ss` for network sockets, and `ps aux` for a one-off snapshot of every process.

2. **Write a Linux command to count the total number of characters and words from the first 10 lines of a file named "wasacustomers.txt".** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1437 (ET: BUET)]*

Answer: The task is to take the `first 10 lines` of the file and count the characters and words in them.
   ```bash
      head -10 wasacustomers.txt | wc -cw
   ```

   How it works
   ```
      head -10 wasacustomers.txt   takes the first 10 lines
           |                       the pipe passes them to the next command
      wc -cw                       counts characters (-c) and words (-w)
   ```

   The `wc` options
   ```
      wc -l    count LINES
      wc -w    count WORDS
      wc -c    count BYTES (characters)
      wc -m    count CHARACTERS (correct for multibyte UTF-8 text)
      wc       with no option : lines, words and bytes together
   ```

   Variants
   ```bash
      head -10 wasacustomers.txt | wc -w        # words only
      head -10 wasacustomers.txt | wc -c        # characters only
      head -10 wasacustomers.txt | wc -m        # characters, UTF-8 aware
      head -10 wasacustomers.txt | wc           # lines, words and characters

      head -n 10 wasacustomers.txt | wc -cw     # -n 10 is the explicit form
   ```

   Sample output
   ```
      $ head -10 wasacustomers.txt | wc -cw
         452     78
         ^       ^
         chars   words
   ```

   Related commands worth knowing
   ```bash
      tail -10 file            # the LAST 10 lines
      tail -f  file            # follow a log file as it grows
      head -5 file | tail -1   # only the 5th line
      sed -n '11,15p' file     # lines 11 to 15
      wc -l file               # how many lines the whole file has
      cat file | wc -w         # words in the WHOLE file
   ```

   - Point worth noting: for text containing Bengali or any other multibyte script, use `wc -m` rather than `wc -c`. `-c` counts bytes, and a Bengali character occupies three bytes in UTF-8, so `-c` would give roughly three times the true character count.

3. **Linux command:** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)], [GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)], [PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1046 (ET: BUET)]*

i) passwd
   ii) cat>file.txt
   iii) telnet
   iv) ls
   v) ping
   vi) su
   vii) nslookup
   viii) mkdir

    Answer: i. `passwd` — change a password
    ```bash
       passwd                       # change your OWN password
       sudo passwd rahim            # change another user's (root only)
       sudo passwd -l rahim         # LOCK the account
       sudo passwd -u rahim         # unlock it
       sudo passwd -e rahim         # force a change at the next login
       passwd -S rahim              # show the password status
    ```
    ```
       $ passwd
       Changing password for rahim.
       Current password:
       New password:
       Retype new password:
       passwd: password updated successfully
    ```
    - Passwords are stored, hashed, in `/etc/shadow`, which only root can read.

    ii. `cat > file.txt` — create a file and type its contents
    ```bash
       cat > file.txt
       This is line one
       This is line two
       <Ctrl + D>                   # end of input
    ```
    ```
       cat       "concatenate" - normally displays a file
       >         redirect the OUTPUT into a file, creating or TRUNCATING it
       Ctrl + D  signals end-of-file, so cat stops reading
    ```
    ```bash
       cat file.txt                 # display the contents
       cat >> file.txt              # APPEND instead of overwriting
       cat file1 file2 > merged.txt # join two files into a third
       cat -n file.txt              # display with line numbers
    ```
    - The trap: `>` destroys the existing contents without warning. Use `>>` to add to a file.

    iii. `telnet` — connect to a remote host
    ```bash
       telnet hostname              # connect on the default port 23
       telnet 192.168.1.10
       telnet google.com 80         # test whether a PORT is open
    ```
    - `telnet` sends everything, including the password, `in plain text`. It is obsolete for remote login and has been replaced by `ssh`. Its one remaining use is as a quick port-connectivity test:
    ```bash
       $ telnet google.com 80
       Trying 142.250.196.14...
       Connected to google.com.        <- port 80 is open
    ```
    - `nc -zv host 80` does the same job more cleanly.

    iv. `ls` — list directory contents
    ```bash
       ls                # names only
       ls -l             # long listing : permissions, owner, size, date
       ls -a             # including hidden (dot) files
       ls -la            # both
       ls -lh            # human-readable sizes
       ls -lt            # newest first
       ls -R             # recurse into subdirectories
    ```

    v. `ping` — test network connectivity
    ```bash
       ping google.com
       ping -c 4 google.com         # send 4 packets and stop
       ping 8.8.8.8                 # test by IP, bypassing DNS
    ```
    ```
       64 bytes from 142.250.196.14: icmp_seq=1 ttl=115 time=12.3 ms
       --- 4 packets transmitted, 4 received, 0% packet loss
    ```
    - It sends an `ICMP Echo Request` and waits for the reply, testing name resolution, reachability and round-trip time together.

    vi. `su` — switch user
    ```bash
       su                     # become root (asks for ROOT's password)
       su -                   # become root WITH root's environment
       su rahim               # become another user
       su - rahim             # with that user's full login environment
       exit                   # return to the previous user
    ```
    ```
       su        switch user, keeping the current environment
       su -      switch user AND load their profile, PATH and home directory
       sudo cmd  run ONE command as root, using YOUR OWN password
    ```
    - `sudo` is preferred over `su` on modern systems: it needs no shared root password, it logs every command, and it grants only what the `/etc/sudoers` file allows.

    Summary

    | Command | Purpose |
    |---|---|
    | `passwd` | Change a password |
    | `cat > file.txt` | Create a file and type its contents |
    | `telnet` | Remote login (obsolete) or a port test |
    | `ls` | List directory contents |
    | `ping` | Test network connectivity |
    | `su` | Switch to another user |

4. **Write Linux command:** *[BCIC Assistant Programmer 14.02.2025 compact it 1324 (ET: BUET)]*
   * **(a) Displays real-time system statistics, including CPU usage, memory usage, running processes, and system load.**
   * **(b) Searches for a specified pattern in a file or output.**
   * **(c) Shows disk usage for all mounted file systems.**
   * **(d) Displays information about system memory (RAM and swap).** *[BCIC Assistant Programmer 14.02.2025 compact it 1325 (ET: BUET)]*

   Answer: (a) Real-time system statistics — CPU, memory, processes, load
   ```bash
      top                    # the classic real-time process viewer
      htop                   # a friendlier colour version, if installed
   ```
   ```
      top - 14:32:01 up 5 days,  3:12,  2 users,  load average: 0.52, 0.58, 0.59
      Tasks: 245 total,   1 running, 244 sleeping
      %Cpu(s):  4.2 us,  1.1 sy,  0.0 ni, 94.5 id
      MiB Mem :  15852.0 total,   4210.5 free,   6120.3 used
   ```
   - Press `q` to quit, `k` to kill a process, `M` to sort by memory and `P` to sort by CPU.

   (b) Search for a pattern in a file or in output
   ```bash
      grep "pattern" filename
      grep -i "pattern" filename       # ignore case
      grep -r "pattern" /path          # search recursively
      grep -n "pattern" filename       # show line numbers
      grep -v "pattern" filename       # INVERT - lines NOT matching
      grep -c "pattern" filename       # count matching lines

      ps aux | grep httpd              # searching the output of another command
   ```

   (c) Disk usage for all mounted file systems
   ```bash
      df -h                   # human readable : G, M, K
      df -Th                  # also shows the filesystem TYPE
      df -i                   # inode usage instead of blocks
   ```
   ```
      Filesystem      Size  Used Avail Use% Mounted on
      /dev/sda2       100G   45G   50G  48% /
      /dev/sda3       399G  120G  259G  32% /home
      tmpfs           7.8G  1.2M  7.8G   1% /run
   ```
   - Do not confuse `df` with `du`: `df` reports `filesystem` usage, while `du` reports the size of `directories`.

   (d) System memory — RAM and swap
   ```bash
      free -h                 # human readable
      free -m                 # in megabytes
      free -g                 # in gigabytes
      cat /proc/meminfo       # the kernel's detailed view
      vmstat                  # memory plus CPU and I/O statistics
   ```
   ```
                     total        used        free      shared  buff/cache   available
      Mem:            15Gi       6.0Gi       4.1Gi       1.2Gi       5.4Gi       8.0Gi
      Swap:          2.0Gi          0B       2.0Gi
   ```

   Summary

   | Requirement | Command |
   |---|---|
   | (a) Real-time CPU, memory, processes, load | `top` (or `htop`) |
   | (b) Search a pattern | `grep "pattern" file` |
   | (c) Disk usage of all filesystems | `df -h` |
   | (d) RAM and swap information | `free -h` |

   - Related monitoring commands worth naming: `uptime` for the load average alone, `iostat` for disk I/O, `netstat` or `ss` for network sockets, and `ps aux` for a one-off snapshot of every process.

5. **ফাইল Rename করার Linux কমান্ড কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Linux has no separate rename command in the classic Unix set. Renaming is done with `mv`.
   ```bash
      mv oldname.txt newname.txt
   ```
   - `mv` means "move". Moving a file to a new name in the same directory `is` a rename, because the file's data never moves — only its directory entry changes.

   Examples
   ```bash
      mv report.txt final_report.txt          # rename a file
      mv olddir newdir                        # rename a directory
      mv /home/user/a.txt /home/user/b.txt    # rename with a full path
      mv -i old.txt new.txt                   # ask before overwriting
      mv -v old.txt new.txt                   # verbose - show what was done
   ```

   Renaming many files at once — the `rename` command
   ```bash
      rename 's/.txt/.doc/' *.txt        # change every .txt to .doc (Perl version)
      rename .txt .doc *.txt             # the util-linux version
   ```

   Renaming many files with a loop, which works everywhere
   ```bash
      for f in *.txt; do
          mv "$f" "${f%.txt}.doc"
      done
   ```

   Points to note
   ```
      mv OVERWRITES the destination silently if it already exists.
           Use  mv -i  to be asked first, or  mv -n  never to overwrite.

      mv also MOVES a file to another directory :
           mv file.txt /home/user/documents/

      Quote names containing spaces :
           mv "my file.txt" "my_file.txt"

      Renaming needs WRITE permission on the DIRECTORY, not on the file.
   ```

   Related commands
   ```
      cp   copy a file
      rm   delete a file
      mv   move or rename
      ln   create a link
   ```
   - Short answer: `mv oldname newname`.

6. **Which file is need by init to get the default run level?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*

Answer: The file is `/etc/inittab`.

   - On a traditional `SysV init` system, `init` reads `/etc/inittab` at boot and finds the default run level in the `initdefault` line.
   ```
      id:3:initdefault:
         ^
         the default run level
   ```

   The run levels
   ```
      0  : Halt - shut the system down
      1  : Single-user mode, for maintenance
      2  : Multi-user without networking (Debian: full multi-user)
      3  : Full multi-user with networking, TEXT console      <- servers
      4  : Unused / user definable
      5  : Full multi-user with a GRAPHICAL interface (X11)   <- desktops
      6  : Reboot
   ```

   Related commands
   ```bash
      runlevel               # show the previous and current run level
      who -r                 # the same information
      init 3                 # switch to run level 3 now
      telinit 5              # the same as init
   ```

   On a modern `systemd` system
   - `/etc/inittab` is no longer used. The equivalent is a symbolic link:
   ```bash
      /etc/systemd/system/default.target
   ```
   ```bash
      systemctl get-default               # show the default target
      systemctl set-default multi-user.target      # equivalent to run level 3
      systemctl set-default graphical.target       # equivalent to run level 5
      systemctl isolate multi-user.target          # switch now
   ```

   Mapping between the two
   ```
      Run level 0  ->  poweroff.target
      Run level 1  ->  rescue.target
      Run level 3  ->  multi-user.target
      Run level 5  ->  graphical.target
      Run level 6  ->  reboot.target
   ```

   - Short answer: `/etc/inittab` on a SysV init system, and `/etc/systemd/system/default.target` on a systemd system. Since almost every current distribution uses systemd, both should be mentioned.

7. **Show last 10 lines of log file which is continuously updating in Linux command?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 417 (ET: BUET)]*

Answer: The command is `tail -f`.
   ```bash
      tail -f /var/log/syslog
   ```

   - `tail` shows the `last` part of a file. By default it prints the last `10` lines, which is exactly what the question asks for, and `-f` means `follow`: the command does not exit but keeps printing new lines as they are appended. This is how a live log is watched.

   Variants
   ```bash
      tail -f logfile             # last 10 lines, then follow
      tail -n 10 -f logfile       # the same, written explicitly
      tail -20f logfile           # last 20 lines, then follow
      tail -F logfile             # follow even if the file is ROTATED or
                                  # recreated - safer for real logs
      tailf logfile               # older equivalent of tail -F
   ```
   - Press `Ctrl + C` to stop following.

   Why `-F` is usually better than `-f`
   ```
      Log files are ROTATED : syslog becomes syslog.1 and a new empty
      syslog is created. With -f, tail keeps reading the OLD file and
      shows nothing further. With -F it notices and follows the new file.
   ```

   Following several files at once
   ```bash
      tail -f /var/log/syslog /var/log/auth.log
      # each file's output is preceded by a ==> filename <== header
   ```

   Combining with grep, which is the usual practical form
   ```bash
      tail -f /var/log/apache2/error.log | grep "500"
      tail -f /var/log/syslog | grep -i "error"
      tail -f app.log | grep --line-buffered "ERROR"   # avoids buffering delay
   ```

   On a systemd system, for service logs
   ```bash
      journalctl -f                        # follow the whole journal
      journalctl -u nginx -f               # follow one service
      journalctl -n 10 -f                  # last 10 entries, then follow
   ```

   Related commands
   ```
      head -10 file      the FIRST 10 lines
      tail -10 file      the LAST 10 lines
      less +F file       like tail -f, but Ctrl+C returns to normal paging
      watch -n 2 cmd     re-run a command every 2 seconds
   ```

   - Short answer: `tail -f filename` — and `tail -F` in production, so that log rotation does not silently stop the output.

8. **Linux Command in ownership and group permission.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 567 (ET: N/A)]*

Answer: Ownership is changed with `chown` and `chgrp`; permissions are changed with `chmod`.

   Changing the owner — `chown`
   ```bash
      chown newowner filename                # change the OWNER only
      chown newowner:newgroup filename       # change owner AND group
      chown :newgroup filename               # change the GROUP only
      chown -R newowner:newgroup /path       # recursive, for a whole tree
      chown --reference=file1 file2          # copy file1's ownership to file2
   ```
   ```bash
      chown rahim report.txt                 # rahim now owns it
      chown rahim:accounts report.txt        # owner rahim, group accounts
      chown -R www-data:www-data /var/www    # typical for a web server
   ```

   Changing the group — `chgrp`
   ```bash
      chgrp newgroup filename
      chgrp -R accounts /home/finance
   ```
   - `chgrp accounts file` and `chown :accounts file` do exactly the same thing.

   Changing permissions — `chmod`
   ```
      Three classes :  u = user (owner) , g = group , o = others , a = all
      Three rights  :  r = read (4) , w = write (2) , x = execute (1)
   ```

   Numeric (octal) form
   ```bash
      chmod 755 filename      # owner rwx , group r-x , others r-x
      chmod 644 filename      # owner rw- , group r-- , others r--
      chmod 700 filename      # owner rwx , nobody else anything
      chmod 777 filename      # everyone everything - rarely wise
      chmod -R 755 /var/www   # recursive
   ```
   ```
      7 = 4+2+1 = rwx        4 = r--
      6 = 4+2   = rw-        2 = -w-
      5 = 4+1   = r-x        1 = --x
      3 = 2+1   = -wx        0 = ---
   ```

   Symbolic form
   ```bash
      chmod u+x script.sh          # add execute for the owner
      chmod g-w file.txt           # remove write from the group
      chmod o=r file.txt           # set others to read only
      chmod a+r file.txt           # add read for everyone
      chmod u=rwx,g=rx,o= file     # set all three at once
   ```

   Viewing the current ownership and permissions
   ```bash
      ls -l report.txt
   ```
   ```
      -rwxr-xr--  1  rahim  accounts  2048  Sep 4 10:30  report.txt
      ^^^^^^^^^^     ^^^^^  ^^^^^^^^
      |||  |||  |||  owner  group
      |||  |||  +--- others : r--
      |||  +-------- group  : r-x
      +------------- owner  : rwx
      ^
      file type : - file , d directory , l link
   ```

   Special permission bits
   ```bash
      chmod u+s file          # SETUID  - run as the file's owner
      chmod g+s directory     # SETGID  - new files inherit the directory's group
      chmod +t /tmp           # STICKY  - only the owner may delete their files
      chmod 1777 /tmp         # the same, in numeric form
   ```

   Summary

   | Task | Command |
   |---|---|
   | Change owner | `chown user file` |
   | Change owner and group | `chown user:group file` |
   | Change group only | `chgrp group file` or `chown :group file` |
   | Change permission (numeric) | `chmod 755 file` |
   | Change permission (symbolic) | `chmod u+x file` |
   | View ownership and permission | `ls -l file` |
   | Apply to a whole tree | add `-R` |

   - Only `root` may give a file away to another user; an ordinary owner may change the group only to one they belong to.

9. **UNIX command with example: File move, Change Directory and search from a specific line.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 500 (ET: IBA)]*

Answer: File move — `mv`
   ```bash
      mv source destination
   ```
   ```bash
      mv report.txt /home/user/documents/          # move to another directory
      mv report.txt final.txt                      # RENAME in place
      mv file1.txt file2.txt /backup/              # move several at once
      mv *.txt /home/user/docs/                    # move by wildcard
      mv -i old.txt new.txt                        # ask before overwriting
      mv -v report.txt /backup/                    # verbose
   ```
   - `mv` serves as both `move` and `rename`, because renaming is simply moving a file to a new name in the same directory.
   - It overwrites the destination `silently` if it exists — use `-i` to be prompted or `-n` never to overwrite.

   Change directory — `cd`
   ```bash
      cd /home/user/documents      # absolute path, from the root
      cd documents                 # relative path, from where you are
      cd ..                        # up one level
      cd ../..                     # up two levels
      cd ~                         # the HOME directory
      cd                           # also home, with no argument
      cd -                         # back to the PREVIOUS directory
      cd /                         # the root directory
   ```
   ```bash
      $ pwd
      /home/rahim
      $ cd documents/reports
      $ pwd
      /home/rahim/documents/reports
      $ cd ../..
      $ pwd
      /home/rahim
   ```
   - `cd` is a `shell built-in`, not a program, because it must change the shell's own working directory.

   Search from a specific line — `grep`, `sed` and `awk`
   ```bash
      # search for a pattern anywhere in the file
      grep "pattern" filename
      grep -n "pattern" filename          # WITH line numbers
      grep -i "pattern" filename          # ignore case
      grep -r "pattern" /path             # recursive
      grep -c "pattern" filename          # count matching lines
      grep -v "pattern" filename          # lines that do NOT match
   ```
   ```bash
      # print a specific RANGE of lines
      sed -n '10,20p' filename            # lines 10 to 20
      sed -n '15p' filename               # only line 15
      awk 'NR >= 10 && NR <= 20' filename # the same, with awk
      head -20 filename | tail -11        # lines 10 to 20, another way
   ```
   ```bash
      # search only FROM a given line onward
      tail -n +10 filename | grep "pattern"       # from line 10 to the end
      sed -n '10,$p' filename | grep "pattern"    # the same
      awk 'NR >= 10 && /pattern/' filename        # awk does both at once
   ```

   Worked example
   ```bash
      $ cat customers.txt
      1  Rahim  Dhaka
      2  Karim  Chattogram
      ...

      $ grep -n "Dhaka" customers.txt
      1:1  Rahim  Dhaka
      14:14 Jamal  Dhaka

      $ sed -n '10,15p' customers.txt        # lines 10 to 15 only

      $ awk 'NR >= 10 && /Dhaka/' customers.txt   # Dhaka, from line 10 onward
   ```

   Summary

   | Task | Command | Example |
   |---|---|---|
   | Move a file | `mv` | `mv a.txt /backup/` |
   | Rename a file | `mv` | `mv a.txt b.txt` |
   | Change directory | `cd` | `cd /home/user` |
   | Go up one level | `cd ..` | |
   | Go home | `cd ~` or `cd` | |
   | Search for a string | `grep` | `grep -n "text" file` |
   | Print a line range | `sed -n` | `sed -n '10,20p' file` |
   | Search from a line onward | `tail -n +N \| grep` | `tail -n +10 f \| grep x` |

10. **Write appropriate linux command:**
| Questions |
|---|
| Show hidden files and directories |
| Delete a directory and its file |
| Prints last five lines of a text file |
| Download a file from an URL |
*[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 474 (ET: N/A)]*

    Answer: The four commands.

    | Requirement | Command |
    |---|---|
    | Show hidden files and directories | `ls -a` |
    | Delete a directory and its files | `rm -r directoryname` |
    | Print the last five lines of a text file | `tail -5 filename` |
    | Download a file from a URL | `wget URL` |

    1. Show hidden files and directories
    ```bash
       ls -a                # all files, including those beginning with .
       ls -la               # long listing with details
       ls -A                # all except . and ..
       ls -alh              # long, all, human-readable sizes
    ```
    - In Linux a `hidden file` is simply one whose name begins with a `dot`: `.bashrc`, `.ssh`, `.config`. There is no hidden attribute as in Windows.

    2. Delete a directory and its contents
    ```bash
       rm -r directoryname          # recursive delete, prompts for some files
       rm -rf directoryname         # force, no prompts at all
       rm -ri directoryname         # ask before each deletion - safest
       rmdir directoryname          # only works if the directory is EMPTY
    ```
    - `rm -rf` is unforgiving: there is no recycle bin, and a mistyped path such as `rm -rf / home` instead of `rm -rf /home` destroys the system.

    3. Print the last five lines
    ```bash
       tail -5 filename
       tail -n 5 filename           # the explicit form
       tail -f filename             # follow a growing log file
       head -5 filename             # the FIRST five lines, for contrast
    ```

    4. Download a file from a URL
    ```bash
       wget https://example.com/file.zip
       wget -O newname.zip URL              # save under a different name
       wget -c URL                          # CONTINUE an interrupted download
       wget -q URL                          # quiet

       curl -O https://example.com/file.zip # curl, keeping the remote name
       curl -o newname.zip URL              # curl, choosing the name
    ```
    ```
       wget : built for downloading; can recurse through a whole site
       curl : built for transferring data with many protocols; better for
              APIs, POST requests and headers
    ```

    Related commands worth knowing
    ```bash
       ls -lt              # sort by modification time
       ls -lS              # sort by size
       cp -r src dest      # copy a directory recursively
       mv a b              # move or rename
       du -sh folder       # total size of a folder
       head -20 file       # first 20 lines
       wc -l file          # count the lines
    ```

11. **Write Linux command to find out the following question:** *[BTCL Assistant Manager (Technical) 2023 compact it 592 (ET: BUET)]*
   (a) To show current file directory.
   (b) To show 11^{\text{th}} to 15^{\text{th}} line from file name myfile.
   (c) To show permission for read, write and execution file name myfile.

    Answer: (a) Show the current working directory
    ```bash
       pwd                     # "print working directory"
    ```
    ```
       $ pwd
       /home/rahim/documents
    ```
    - To list what is `in` the current directory instead:
    ```bash
       ls                      # names only
       ls -l                   # long listing with permissions and sizes
       ls -la                  # including hidden files
    ```

    (b) Show the 11th to 15th line of a file named `myfile`
    ```bash
       sed -n '11,15p' myfile
    ```
    ```
       sed     the stream editor
       -n      do not print every line automatically
       11,15   the range of lines
       p       print the selected lines
    ```
    Other ways to do the same thing
    ```bash
       head -15 myfile | tail -5           # first 15 lines, then the last 5 of those
       awk 'NR >= 11 && NR <= 15' myfile   # NR is the current line number
       awk 'NR==11, NR==15' myfile
       tail -n +11 myfile | head -5        # from line 11, take 5
    ```

    (c) Show the read, write and execute permission of `myfile`
    ```bash
       ls -l myfile
    ```
    ```
       -rwxr-xr--  1  rahim  accounts  2048  Sep 4 10:30  myfile
       ^^^^^^^^^^     ^^^^^  ^^^^^^^^
       |||  |||  |||  owner  group
       |||  |||  +--- others : r--     (read only)
       |||  +-------- group  : r-x     (read, execute)
       +------------- owner  : rwx     (read, write, execute)
       ^
       file type : - regular file , d directory , l symbolic link
    ```
    Other ways
    ```bash
       stat myfile                     # detailed metadata
       stat -c "%A %a %n" myfile       # e.g. "-rwxr-xr-- 754 myfile"
       namei -l myfile                 # permissions of every element of the path
       getfacl myfile                  # access control lists, if used
    ```
    ```
       $ stat -c "%A %a %n" myfile
       -rwxr-xr-- 754 myfile
    ```

    Reading the permission numbers
    ```
       r = 4 , w = 2 , x = 1

       rwx = 4+2+1 = 7
       r-x = 4+0+1 = 5
       r-- = 4+0+0 = 4
       ->  754
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | (a) Current directory | `pwd` |
    | (b) Lines 11 to 15 of `myfile` | `sed -n '11,15p' myfile` |
    | (c) Permissions of `myfile` | `ls -l myfile` |

12. **Write down the names of the three users who can access a file on directory on Linux.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 447 (ET: BUET)]*

Answer: Linux defines `three` classes of user for every file and directory.
    ```
       1. USER   (owner)  - u   : the user who owns the file
       2. GROUP           - g   : the members of the file's group
       3. OTHERS          - o   : everyone else on the system
    ```
    - A fourth shorthand, `a` (all), refers to all three at once.

    How they appear in a listing
    ```bash
       $ ls -l report.txt
       -rwxr-xr--  1  rahim  accounts  2048  Sep 4 10:30  report.txt
        |  |  |       ^^^^^  ^^^^^^^^
        |  |  |       owner  group
        |  |  +--- OTHERS : r--   read only
        |  +------ GROUP  : r-x   read and execute
        +--------- USER   : rwx   read, write and execute
    ```

    What each class means
    ```
       USER (owner)
            The user who created the file, or to whom it was given with
            chown. Has the most control, and is the only one who may change
            the file's permissions.

       GROUP
            Every file belongs to one group. All members of that group get
            the group permissions. This is how a team shares files without
            opening them to everyone.

       OTHERS
            Every other account on the system - anyone who is neither the
            owner nor a member of the group.
    ```

    Permissions each class may hold
    ```
       r = read    (4)   view the contents; for a directory, list it
       w = write   (2)   modify; for a directory, create or delete files in it
       x = execute (1)   run it; for a directory, ENTER it (cd into it)
    ```

    Setting permissions per class
    ```bash
       chmod u+x file          # give the OWNER execute
       chmod g-w file          # remove write from the GROUP
       chmod o=r file          # set OTHERS to read only
       chmod a+r file          # give everyone read

       chmod 754 file          # owner rwx (7) , group r-x (5) , others r-- (4)
    ```

    Changing the owner and the group
    ```bash
       chown rahim file.txt              # change the USER
       chgrp accounts file.txt           # change the GROUP
       chown rahim:accounts file.txt     # change both at once
    ```

    Seeing who you are and which groups you belong to
    ```bash
       whoami            # the current username
       id                # uid, gid and all group memberships
       groups            # just the group names
       id rahim          # the same for another user
    ```

    - One user stands outside the scheme: `root`, the superuser, whose UID is 0. Root bypasses every permission check, which is why administrative work is done with `sudo` rather than by logging in as root.
    - A fourth, finer mechanism exists for unusual cases: `ACLs` (`setfacl` and `getfacl`), which grant permission to a named individual outside the three classes.

13. **You need to find the total number of linux of the .c and .h file in the current directory formulas the linux commands to display this......... (Approximate)** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*

Answer: The task is to count the total number of `lines` in all `.c` and `.h` files in the current directory.
    ```bash
       wc -l *.c *.h
    ```
    - This lists each file with its line count and prints a `total` at the end.
    ```
       $ wc -l *.c *.h
          120 main.c
           85 utils.c
           40 main.h
           25 utils.h
          270 total
    ```

    Just the total
    ```bash
       cat *.c *.h | wc -l
       wc -l *.c *.h | tail -1
    ```

    Including subdirectories, which is the usual real requirement
    ```bash
       find . -name "*.c" -o -name "*.h" | xargs wc -l

       find . \( -name "*.c" -o -name "*.h" \) -exec wc -l {} +

       find . -name "*.[ch]" | xargs wc -l          # compact form
    ```
    - The brackets group the `-o` (or) condition, and they must be escaped as `\(` and `\)` in the shell.

    Total only, from a recursive search
    ```bash
       find . -name "*.[ch]" -exec cat {} + | wc -l

       find . -name "*.[ch]" | xargs cat | wc -l
    ```

    Handling filenames containing spaces
    ```bash
       find . -name "*.[ch]" -print0 | xargs -0 wc -l
    ```
    - `-print0` and `-xargs -0` separate names with a null byte instead of whitespace, so a name such as `my file.c` is not split in two.

    Counting the number of `files` rather than lines
    ```bash
       ls *.c *.h | wc -l                    # in this directory
       find . -name "*.[ch]" | wc -l         # recursively
    ```

    Counting lines of actual code, ignoring blanks and comments
    ```bash
       grep -v "^\s*$" *.c *.h | wc -l               # non-blank lines
       grep -vE "^\s*(//|/\*|\*|$)" *.c | wc -l      # rough "code only" count
       cloc .                                        # the proper tool, if installed
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | Line count of each `.c` and `.h`, with a total | `wc -l *.c *.h` |
    | Total only | `cat *.c *.h \| wc -l` |
    | Including subdirectories | `find . -name "*.[ch]" \| xargs wc -l` |
    | Number of such files | `find . -name "*.[ch]" \| wc -l` |

    - The `wc` options for reference: `-l` lines, `-w` words, `-c` bytes, `-m` characters.

14. **Find the possible path to know how data on the internet treavels from your mechine to the site www.bicic.gov.bd. Write down the necessary command to accomplish this.** *[BICIC Assistant Programmer 2022 compact it 633 (ET: BUET)]*

Answer: The command is `traceroute`.
    ```bash
       traceroute www.bicic.gov.bd
    ```
    - It shows every `router (hop)` a packet passes through on its way to the destination, together with the round-trip time to each.

    Sample output
    ```
       traceroute to www.bicic.gov.bd (203.112.x.x), 30 hops max, 60 byte packets
        1  192.168.1.1 (192.168.1.1)        1.234 ms  1.180 ms  1.150 ms
        2  10.10.0.1 (10.10.0.1)            5.421 ms  5.390 ms  5.360 ms
        3  isp-gateway.net (203.82.x.x)    12.567 ms 12.540 ms 12.510 ms
        4  bdix.net.bd (103.15.x.x)        18.234 ms 18.200 ms 18.180 ms
        5  203.112.x.x (203.112.x.x)       22.891 ms 22.850 ms 22.820 ms
    ```
    ```
       Each line = one hop
       Three times = three probe packets, to show consistency
       * * *  = that hop did not reply (often a firewall blocking ICMP)
    ```

    How it works
    - It sends packets with a deliberately small `TTL` (Time To Live). The first packet has TTL = 1, so the first router decrements it to 0, discards it and returns an `ICMP Time Exceeded` message — revealing its address. The next packet has TTL = 2, revealing the second router, and so on until the destination is reached.

    Variants and options
    ```bash
       traceroute -n www.bicic.gov.bd      # numeric only, skip DNS lookups (faster)
       traceroute -m 15 host               # limit to 15 hops
       traceroute -I host                  # use ICMP instead of UDP
       traceroute -T -p 80 host            # TCP to port 80, passes many firewalls
       traceroute6 host                    # IPv6
    ```

    Equivalents on other systems
    ```bash
       tracert www.bicic.gov.bd            # WINDOWS
       tracepath www.bicic.gov.bd          # Linux, no root needed
       mtr www.bicic.gov.bd                # traceroute + ping, live and continuous
    ```
    - `mtr` is the most useful of these in practice: it keeps probing and shows packet loss per hop, which identifies exactly where a connection degrades.

    Related diagnostic commands
    ```bash
       ping www.bicic.gov.bd        # is the host reachable, and how fast
       nslookup www.bicic.gov.bd    # resolve the name to an IP address
       dig www.bicic.gov.bd         # detailed DNS query
       host www.bicic.gov.bd        # simple DNS lookup
       whois bicic.gov.bd           # registration details
       curl -I https://www.bicic.gov.bd   # HTTP headers only
    ```

    A practical diagnostic order
    ```
       1. ping        - is the host up at all?
       2. nslookup    - does the name resolve correctly?
       3. traceroute  - where along the path does it fail or slow down?
       4. mtr         - which hop is losing packets, over time?
    ```

    - Short answer: `traceroute www.bicic.gov.bd` on Linux, or `tracert` on Windows.

15. **You want to run some specific commands at some price schedules time. Which command will have to be used for this.** *[BICIC Assistant Programmer 2022 compact it 633 (ET: BUET)]*

Answer: The command is `cron`, configured through `crontab`. For a task that should run `once` at a particular time, the command is `at`.

    `cron` — for repeating scheduled commands
    ```bash
       crontab -e          # edit the current user's crontab
       crontab -l          # list the scheduled jobs
       crontab -r          # remove all of them
       crontab -u rahim -e # edit another user's (needs root)
    ```

    The crontab format
    ```
       *  *  *  *  *  command_to_run
       |  |  |  |  |
       |  |  |  |  +--- day of week   (0-7, both 0 and 7 mean Sunday)
       |  |  |  +------ month         (1-12)
       |  |  +--------- day of month  (1-31)
       |  +------------ hour          (0-23)
       +--------------- minute        (0-59)
    ```

    Examples
    ```bash
       0 2 * * *      /home/user/backup.sh
            # every day at 02:00

       */15 * * * *   /home/user/check.sh
            # every 15 minutes

       0 0 1 * *      /home/user/monthly_report.sh
            # at midnight on the 1st of every month

       30 8 * * 1-5   /home/user/office_task.sh
            # 08:30, Monday to Friday

       0 */6 * * *    /home/user/sync.sh
            # every 6 hours

       @reboot        /home/user/startup.sh
            # once, at every system boot
    ```

    Special shorthand strings
    ```
       @reboot , @yearly , @monthly , @weekly , @daily , @hourly
    ```

    `at` — for a command to run once, at a stated time
    ```bash
       at 14:30
       > /home/user/script.sh
       > <Ctrl+D>

       at now + 2 hours
       at 10:00 tomorrow
       at 3:00 PM next Friday

       atq                  # list pending 'at' jobs
       atrm 5               # remove job number 5
    ```

    On a systemd system — `systemd timers`
    ```bash
       systemctl list-timers                 # show all timers
       systemctl enable --now mytask.timer
    ```
    - Timers are more powerful than cron: they log to the journal, can depend on other units, and can catch up on a job missed while the machine was off (`Persistent=true`).

    Which to use
    ```
       cron / crontab  : a command that must run REPEATEDLY on a schedule
       at              : a command that must run ONCE, at a future time
       systemd timer   : modern replacement for cron, with logging and
                         dependency handling
       watch           : re-run a command every few seconds interactively -
                         not a scheduler
    ```

    Practical points
    ```
       Always use ABSOLUTE paths in a cron job. Cron runs with a very
            limited PATH, so 'python script.py' often fails where
            '/usr/bin/python3 /home/user/script.py' works.

       Redirect the output, or cron will try to e-mail it :
            0 2 * * * /home/user/backup.sh >> /var/log/backup.log 2>&1

       The cron daemon must be running :  systemctl status cron
       System-wide jobs live in /etc/crontab and /etc/cron.d/
    ```

    - Short answer: `cron` (edited with `crontab -e`) for repeating jobs, and `at` for a one-off job at a scheduled time.

16. **Linux Command লিখ:** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
   a) একটি ফোল্ডারের সকল ফাইল দেখানোর কমান্ড।
   b) নতুন ডিরেক্টরি তৈরির কমান্ড।
   c) ফাইল এ্যাকসেস পারমিশন দেখানোর কমান্ড।

    Answer: (Answered in English, as required for IT topics.) (a) Show all the files in a folder
    ```bash
       ls                      # names only
       ls -l                   # long listing : permissions, owner, size, date
       ls -a                   # ALL files, including hidden ones (starting with .)
       ls -la                  # long listing including hidden files
       ls -lh                  # human-readable sizes : K, M, G
       ls /home/user           # list a specific folder
    ```
    ```
       $ ls -la
       total 24
       drwxr-xr-x  3 rahim rahim 4096 Sep  4 10:30 .
       drwxr-xr-x 20 rahim rahim 4096 Sep  4 09:15 ..
       -rw-r--r--  1 rahim rahim  220 Sep  4 10:00 .bashrc
       -rwxr-xr-x  1 rahim rahim 1024 Sep  4 10:30 script.sh
    ```

    (b) Create a new directory
    ```bash
       mkdir foldername                    # create one directory
       mkdir dir1 dir2 dir3                # create several at once
       mkdir -p /home/user/a/b/c           # create the whole path, parents too
       mkdir -m 755 foldername             # create with given permissions
       mkdir -v foldername                 # verbose - confirm what was created
    ```
    - `-p` is the important option: without it, `mkdir a/b/c` fails unless `a/b` already exists.

    (c) Show the access permission of a file
    ```bash
       ls -l filename
    ```
    ```
       -rwxr-xr--  1  rahim  accounts  2048  Sep 4 10:30  filename
       ^^^^^^^^^^
       |||  |||  +--- others : r--   read only
       |||  +-------- group  : r-x   read and execute
       +------------- owner  : rwx   read, write, execute
       ^
       type : - file , d directory , l link
    ```
    ```bash
       stat filename                    # full metadata
       stat -c "%A %a %n" filename      # e.g. "-rwxr-xr-- 754 filename"
       namei -l /path/to/file           # permissions of every path component
    ```

    Reading the numbers
    ```
       r = 4 , w = 2 , x = 1

       rwx = 7 , r-x = 5 , r-- = 4     ->  754
    ```

    Changing permissions, for completeness
    ```bash
       chmod 755 filename          # numeric
       chmod u+x filename          # symbolic : add execute for the owner
       chmod -R 755 foldername     # recursive
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | (a) Show all files in a folder | `ls -la` |
    | (b) Create a new directory | `mkdir foldername` |
    | (c) Show a file's permissions | `ls -l filename` |

17. **UNIX command (directory listing with hidden files).** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*

Answer: The command is `ls -a`.
    ```bash
       ls -a                   # list ALL entries, including hidden ones
       ls -A                   # all except . and ..
       ls -la                  # long listing with details, including hidden
       ls -alh                 # long, all, human-readable sizes
    ```

    What a hidden file is in Unix
    - Any file or directory whose name `begins with a dot`. There is no hidden attribute as in Windows — the dot is the whole mechanism.
    ```
       .bashrc      .profile      .ssh/      .config/      .git/
    ```

    Example
    ```
       $ ls
       documents  script.sh  report.txt

       $ ls -a
       .  ..  .bashrc  .profile  .ssh  documents  script.sh  report.txt

       $ ls -la
       total 32
       drwxr-xr-x  4 rahim rahim 4096 Sep  4 10:30 .
       drwxr-xr-x 20 root  root  4096 Sep  4 09:15 ..
       -rw-r--r--  1 rahim rahim  220 Sep  4 10:00 .bashrc
       -rw-r--r--  1 rahim rahim  807 Sep  4 10:00 .profile
       drwx------  2 rahim rahim 4096 Sep  4 10:20 .ssh
       drwxr-xr-x  2 rahim rahim 4096 Sep  4 10:30 documents
       -rwxr-xr-x  1 rahim rahim 1024 Sep  4 10:30 script.sh
    ```
    ```
       .   the CURRENT directory
       ..  the PARENT directory

       -A suppresses these two, which is often what is actually wanted.
    ```

    Useful `ls` options
    ```
       -l   long format : permissions, links, owner, group, size, date
       -a   all, including hidden
       -A   almost all - hidden, but not . and ..
       -h   human-readable sizes (with -l)
       -t   sort by modification time, newest first
       -S   sort by size, largest first
       -r   reverse the sort order
       -R   recurse into subdirectories
       -d   the directory itself, not its contents
       -i   show inode numbers
       -F   append a symbol : / directory , * executable , @ link
    ```

    Common combinations
    ```bash
       ls -lah                 # everything, readable    (the most used)
       ls -lt                  # newest first
       ls -lS                  # largest first
       ls -ltr                 # oldest last - handy for log directories
       ls -ld foldername       # the folder's own entry, not its contents
       ls -R                   # the whole tree
    ```

    Listing only hidden files
    ```bash
       ls -d .*                # only entries beginning with a dot
       ls -A | grep "^\."      # the same, filtered
    ```

    - Short answer: `ls -a` (or `ls -la` for details).

18. **Difference between below 3 linux command: cd, cd usr/desk/home, cd/user/desk/home** *[EGCB Assistant Engineer (CSE) 2022 compact it 717 (ET: BUET)]*

Answer: The three differ in `where they start from` — and one of them contains a mistake.

    1. `cd`
    ```bash
       cd
    ```
    - With `no argument`, `cd` goes to the user's `home directory`. It is exactly equivalent to `cd ~` or `cd $HOME`.
    ```
       $ pwd
       /var/log
       $ cd
       $ pwd
       /home/rahim
    ```

    2. `cd usr/desk/home` — a RELATIVE path
    ```bash
       cd usr/desk/home
    ```
    - There is `no leading slash`, so the path is `relative to the current directory`. The shell looks for a folder named `usr` `inside where you are now`.
    ```
       If pwd is /home/rahim  ->  it tries  /home/rahim/usr/desk/home
       If pwd is /tmp         ->  it tries  /tmp/usr/desk/home
    ```
    - The result therefore `depends on where you are standing`. If no such folder exists there, the shell reports:
    ```
       bash: cd: usr/desk/home: No such file or directory
    ```

    3. `cd/user/desk/home` — a SYNTAX ERROR as written
    ```bash
       cd/user/desk/home
    ```
    - There is `no space` between `cd` and the path, so the shell treats the whole string as one command name and looks for a program called `cd/user/desk/home`.
    ```
       bash: cd/user/desk/home: No such file or directory
    ```
    - What was almost certainly intended is:
    ```bash
       cd /user/desk/home
    ```
    - With the space, this is an `absolute path`: the leading `/` means start from the `root` of the filesystem, so it always refers to the same place whatever the current directory is.

    Comparison

    | Command | Type | Starts from | Result |
    |---|---|---|---|
    | `cd` | No argument | — | Goes to the home directory |
    | `cd usr/desk/home` | `Relative` path | The current directory | Depends on where you are |
    | `cd/user/desk/home` | `Syntax error` | — | Command not found — a space is missing |
    | `cd /user/desk/home` | `Absolute` path | The root `/` | Always the same directory |

    Absolute versus relative, the essential distinction
    ```
       ABSOLUTE : begins with /   ->  always from the root
                  /home/rahim/documents

       RELATIVE : does not begin with /  ->  from the current directory
                  documents
                  ../documents
                  ./script.sh
    ```

    Other forms of `cd`
    ```bash
       cd ..            # up one level
       cd ../..         # up two levels
       cd ~             # home directory
       cd ~rahim        # another user's home directory
       cd -             # back to the PREVIOUS directory
       cd /             # the root directory
    ```

    - One further point worth noting: `cd` is a `shell built-in`, not an external program. It has to be, because a child process cannot change its parent's working directory — only the shell itself can.

19. **Linux Command: Write down the linux command: All hidden flies, remove a file, permission of a file, search for a string.** *[Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)], [MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*

Answer: The four commands.

    1. Show all hidden files
    ```bash
       ls -a                   # all entries, including hidden
       ls -la                  # long listing with details
       ls -A                   # all except . and ..
       ls -d .*                # ONLY the hidden entries
    ```
    - A hidden file in Unix is simply one whose name `begins with a dot`: `.bashrc`, `.ssh`, `.config`.

    2. Remove a file
    ```bash
       rm filename                  # delete one file
       rm file1 file2 file3         # several at once
       rm *.txt                     # by wildcard
       rm -i filename               # ask before deleting - safest
       rm -f filename               # force, no prompt, no error if missing

       rm -r foldername             # a DIRECTORY and its contents
       rm -rf foldername            # force recursive - dangerous
       rmdir foldername             # only if the directory is EMPTY
    ```
    - There is no recycle bin. `rm -rf` on the wrong path is unrecoverable.

    3. Show or set the permission of a file
    ```bash
       ls -l filename              # SHOW the permissions
       stat -c "%A %a %n" file     # e.g. "-rwxr-xr-- 754 file"

       chmod 755 filename          # SET, numeric form
       chmod u+x filename          # SET, symbolic form
       chmod -R 755 folder         # recursive
    ```
    ```
       -rwxr-xr--
       |||  |||  +--- others : r--
       |||  +-------- group  : r-x
       +------------- owner  : rwx

       r = 4 , w = 2 , x = 1     ->   rwx = 7 , r-x = 5 , r-- = 4  ->  754
    ```

    4. Search for a string
    ```bash
       grep "string" filename           # basic search
       grep -i "string" filename        # ignore case
       grep -n "string" filename        # with line numbers
       grep -r "string" /path           # recursive, through a directory tree
       grep -v "string" filename        # lines that do NOT match
       grep -c "string" filename        # count the matching lines
       grep -w "string" filename        # whole word only
       grep -l "string" *.txt           # just the names of matching files

       grep -rn "string" .              # the everyday combination
    ```
    ```bash
       # searching the output of another command
       ps aux | grep httpd
       dmesg | grep -i error
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | All hidden files | `ls -a` |
    | Remove a file | `rm filename` |
    | Remove a directory | `rm -r foldername` |
    | Show permissions | `ls -l filename` |
    | Set permissions | `chmod 755 filename` |
    | Search for a string | `grep "string" filename` |

20. **(b) Write Linux commands to: (i) Make a directory named PSC (ii) Copy a directory with all its Contents into a directory name/home/admin.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*

Answer: (i) Make a directory named `PSC`
    ```bash
       mkdir PSC
    ```
    ```bash
       mkdir -p /home/admin/PSC        # create the whole path if parents are missing
       mkdir -m 755 PSC                # create with specific permissions
       mkdir -v PSC                    # verbose - confirm what was created
    ```

    (ii) Copy a directory with all its contents into `/home/admin`
    ```bash
       cp -r PSC /home/admin/
    ```
    ```
       cp   copy
       -r   RECURSIVE - copy the directory and everything inside it
    ```
    - Without `-r`, `cp` refuses:
    ```
       cp: -r not specified; omitting directory 'PSC'
    ```

    Better variants
    ```bash
       cp -a PSC /home/admin/          # ARCHIVE mode - preserves permissions,
                                       # ownership, timestamps and links.
                                       # This is usually what is wanted.

       cp -rv PSC /home/admin/         # verbose - list each file copied
       cp -ri PSC /home/admin/         # ask before overwriting anything
       cp -ru PSC /home/admin/         # UPDATE - copy only newer files
    ```

    A subtlety about the trailing slash
    ```bash
       cp -r PSC  /home/admin/         # creates  /home/admin/PSC
       cp -r PSC/ /home/admin/         # same result on most systems
       cp -r PSC/. /home/admin/        # copies the CONTENTS of PSC directly
                                       # into /home/admin, without the PSC folder
    ```

    For large directories, `rsync` is better
    ```bash
       rsync -av PSC /home/admin/           # archive mode, verbose
       rsync -av --progress PSC /home/admin/
       rsync -av --delete PSC/ /home/admin/PSC/   # make the target an exact mirror
    ```
    - `rsync` can resume an interrupted copy and transfers only what has changed, so it is the standard tool for backups and for copying over a network.

    Related commands
    ```bash
       mv PSC /home/admin/          # MOVE instead of copy
       rm -r PSC                    # remove the directory and its contents
       ls -la /home/admin/PSC       # verify the result
       du -sh /home/admin/PSC       # check the copied size
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | (i) Make a directory `PSC` | `mkdir PSC` |
    | (ii) Copy it with all contents to `/home/admin` | `cp -r PSC /home/admin/` |
    | Preferred form, preserving attributes | `cp -a PSC /home/admin/` |

21. **In Linux, History is a very useful command to show you all of the last commands that have been recently used. Grep is a Linux command-line tool used to search for a string of characters in a specified file. Write grep and history command to find previous commands in Linux.** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*

Answer: The two commands are used together with a `pipe`, so that `history` produces the list and `grep` filters it.
    ```bash
       history | grep "command"
    ```

    Examples
    ```bash
       history | grep "ssh"          # every past command containing ssh
       history | grep "chmod"        # every chmod ever run
       history | grep -i "mysql"     # ignore case
       history | grep "apt" | tail -5    # the last 5 matching commands
    ```
    ```
       $ history | grep "ssh"
         245  ssh admin@192.168.1.10
         318  ssh-keygen -t rsa
         402  ssh -p 2222 user@server.com
    ```
    - The number on the left is the command's position in the history list, and it can be used to re-run the command.

    Using `history` on its own
    ```bash
       history                   # the whole history list
       history 20                # the last 20 commands
       history -c                # CLEAR the history
       history -d 245            # delete entry number 245
       !245                      # re-run command number 245
       !!                        # re-run the previous command
       !ssh                      # re-run the last command starting with "ssh"
    ```

    The interactive alternative — reverse search
    ```
       Press  Ctrl + R  , then start typing.
       Bash searches backwards through the history as you type.
       Press Ctrl+R again to step to an earlier match, Enter to run it.
    ```

    Useful `grep` options in this context
    ```bash
       history | grep -n "git"           # with line numbers
       history | grep -c "sudo"          # COUNT how many times sudo was used
       history | grep -v "ls"            # everything EXCEPT ls
       history | grep -E "ssh|scp|sftp"  # any of several patterns
       history | grep "docker" | wc -l   # count docker commands
    ```

    Finding the most frequently used commands
    ```bash
       history | awk '{print $2}' | sort | uniq -c | sort -rn | head -10
    ```
    ```
       $ history | awk '{print $2}' | sort | uniq -c | sort -rn | head -5
          152 ls
           98 cd
           76 git
           54 vim
           41 grep
    ```

    Where the history is kept
    ```
       ~/.bash_history        the file, written when the shell exits
       HISTSIZE               how many commands are kept in memory
       HISTFILESIZE           how many are kept in the file
       HISTCONTROL=ignoredups suppress consecutive duplicates
       HISTTIMEFORMAT="%F %T "  prepend a timestamp to each entry
    ```
    ```bash
       export HISTTIMEFORMAT="%F %T "
       history | grep "ssh"
       # 245  2026-09-01 14:32:10 ssh admin@192.168.1.10
    ```

    - Security point worth stating: a password typed on the command line ends up in `~/.bash_history` in plain text. Prefixing a command with a `space` keeps it out of the history when `HISTCONTROL=ignorespace` is set, and a password should never be passed as a command-line argument in the first place.

22. **Write down a shell script program that would add the line “This is my file” at the top of each file having the extention ‘txt’ in the current directory. Note that all the other contents of the .txt file(s) would remain unchanged and start from the second line.** *[BPDB Assistant Engineer (CSE) 2021 compact it 818 (ET: BUET)]*

Answer: The script must insert a line at the `top` of every `.txt` file while keeping the rest of the contents unchanged, starting from the second line.

    Method 1 — using `sed` (the shortest)
    ```bash
    #!/bin/bash

    for file in *.txt
    do
        if [ -f "$file" ]; then
            sed -i '1i This is my file' "$file"
            echo "Updated: $file"
        fi
    done
    ```
    ```
       sed -i        edit the file IN PLACE
       1i text       INSERT 'text' BEFORE line 1
    ```

    Method 2 — using a temporary file (works on every Unix)
    ```bash
    #!/bin/bash

    for file in *.txt
    do
        if [ -f "$file" ]; then
            echo "This is my file" > temp_file
            cat "$file" >> temp_file
            mv temp_file "$file"
            echo "Updated: $file"
        fi
    done
    ```
    - `>` creates the temporary file with the new first line, `>>` appends the original contents, and `mv` puts it back. This is the classic portable approach.

    Method 3 — using `cat` with process substitution
    ```bash
    #!/bin/bash

    for file in *.txt
    do
        [ -f "$file" ] || continue
        printf 'This is my file\n%s' "$(cat "$file")" > "$file.tmp"
        mv "$file.tmp" "$file"
    done
    ```

    Running the script
    ```bash
       chmod +x addline.sh          # make it executable
       ./addline.sh                 # run it
    ```

    Before and after
    ```
       BEFORE  (report.txt)          AFTER (report.txt)
       -------------------          --------------------
       Line one of the report        This is my file
       Line two                      Line one of the report
       Line three                    Line two
                                     Line three
    ```

    A safer version, taking a backup first
    ```bash
    #!/bin/bash

    LINE="This is my file"

    for file in *.txt
    do
        if [ -f "$file" ]; then
            cp "$file" "$file.bak"                 # keep a backup
            sed -i "1i $LINE" "$file"
            echo "Updated $file (backup: $file.bak)"
        fi
    done

    echo "Done. $(ls *.txt | wc -l) files processed."
    ```
    - `sed -i.bak '1i ...' file` does the same in one step, creating `file.bak` automatically.

    Including subdirectories
    ```bash
    #!/bin/bash

    find . -type f -name "*.txt" | while read -r file
    do
        sed -i '1i This is my file' "$file"
        echo "Updated: $file"
    done
    ```

    Points worth stating
    ```
       ALWAYS quote "$file" - without the quotes, a filename containing a
            space is split into two arguments and the script fails.

       [ -f "$file" ] checks that it really is a regular file, which also
            guards against the case where NO .txt file exists and the shell
            leaves the literal string "*.txt" in the variable.

       sed -i is a GNU extension. On macOS or BSD it must be written
            sed -i '' '1i\' ... , so the temporary-file method is more portable.

       Test on a copy first. sed -i overwrites the original with no undo.
    ```

23. **Write the following UNIX command with example: (a) ls (b) grep (c) ssh** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820 (ET: BUET)]*

Answer: (a) `ls` — list directory contents
    ```bash
       ls                      # names only
       ls -l                   # long listing : permissions, owner, size, date
       ls -a                   # ALL entries, including hidden (dot) files
       ls -la                  # long listing including hidden files
       ls -lh                  # human-readable sizes : K, M, G
       ls -lt                  # sort by modification time, newest first
       ls -lS                  # sort by size, largest first
       ls -R                   # recurse into subdirectories
       ls /home/user           # list a specific directory
    ```
    ```
       $ ls -lh
       total 24K
       drwxr-xr-x 2 rahim rahim 4.0K Sep  4 10:30 documents
       -rwxr-xr-x 1 rahim rahim 1.0K Sep  4 10:30 script.sh
       -rw-r--r-- 1 rahim rahim  15K Sep  4 09:15 report.txt
       ^          ^ ^     ^      ^    ^                ^
       perms      | owner group  size date             name
                  links
    ```

    (b) `grep` — search for a pattern
    ```bash
       grep "pattern" filename          # basic search
       grep -i "pattern" file           # ignore case
       grep -n "pattern" file           # show line numbers
       grep -r "pattern" /path          # recursive through a directory tree
       grep -v "pattern" file           # INVERT : lines that do NOT match
       grep -c "pattern" file           # COUNT the matching lines
       grep -w "word" file              # whole word only
       grep -l "pattern" *.txt          # just the names of matching files
       grep -E "cat|dog" file           # extended regex : either pattern
    ```
    ```
       $ grep -n "error" /var/log/syslog
       142:Sep  4 10:15:22 server kernel: error reading device
       289:Sep  4 11:02:10 server httpd: error 500 on /index.php

       $ ps aux | grep httpd            # filtering another command's output
    ```
    - The name comes from the `ed` editor command `g/re/p` — globally search for a regular expression and print.

    (c) `ssh` — secure shell, log in to a remote machine
    ```bash
       ssh username@hostname                    # basic login
       ssh rahim@192.168.1.10
       ssh -p 2222 rahim@server.com             # a non-standard port
       ssh -i ~/.ssh/id_rsa rahim@server.com    # use a specific private key
       ssh rahim@server.com "df -h"             # run ONE command and return
       ssh -X rahim@server.com                  # forward X11, for GUI programs
       ssh -v rahim@server.com                  # verbose, for debugging
    ```
    ```
       $ ssh admin@192.168.1.10
       admin@192.168.1.10's password:
       Welcome to Ubuntu 22.04 LTS
       admin@server:~$
    ```
    - `ssh` encrypts everything, which is why it replaced `telnet` and `rlogin`. It listens on TCP port `22` by default.

    Key-based login, which is the normal practice
    ```bash
       ssh-keygen -t rsa -b 4096                # generate a key pair
       ssh-copy-id rahim@server.com             # install the public key remotely
       ssh rahim@server.com                     # now logs in with no password
    ```

    Related tools in the same family
    ```bash
       scp file.txt rahim@server:/home/rahim/   # copy a file over SSH
       scp -r folder rahim@server:/home/        # copy a directory
       sftp rahim@server                        # interactive file transfer
       rsync -avz -e ssh folder rahim@server:/  # efficient sync over SSH
    ```

    Summary

    | Command | Purpose | Common form |
    |---|---|---|
    | `ls` | List directory contents | `ls -la` |
    | `grep` | Search for a pattern | `grep -rn "text" .` |
    | `ssh` | Secure remote login | `ssh user@host` |

24. **(a) Check if the website of ‘TGTDCL’. (b) How to create folder in sub-directory?** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*

Answer: (a) Check whether the TGTDCL website is reachable

    Several commands answer different parts of "is the site up".
    ```bash
       ping www.tgtdcl.gov.bd               # is the host reachable at all?
       ping -c 4 www.tgtdcl.gov.bd          # send only 4 packets and stop
    ```
    ```
       PING www.tgtdcl.gov.bd (203.112.x.x) 56(84) bytes of data.
       64 bytes from 203.112.x.x: icmp_seq=1 ttl=54 time=12.3 ms
       64 bytes from 203.112.x.x: icmp_seq=2 ttl=54 time=11.8 ms
       --- 2 packets transmitted, 2 received, 0% packet loss
    ```
    ```bash
       curl -I https://www.tgtdcl.gov.bd    # HTTP headers only - is the SITE up?
    ```
    ```
       HTTP/1.1 200 OK
       Server: nginx
       Content-Type: text/html
    ```
    - `ping` tests the `host`; `curl -I` tests the `web service`. A server can answer ping while its web server is down, so both are worth showing.
    ```bash
       wget --spider https://www.tgtdcl.gov.bd     # check without downloading
       nslookup www.tgtdcl.gov.bd                  # does the name resolve?
       dig www.tgtdcl.gov.bd                       # detailed DNS answer
       host www.tgtdcl.gov.bd                      # simple DNS lookup
       traceroute www.tgtdcl.gov.bd                # where the path fails
       telnet www.tgtdcl.gov.bd 80                 # is port 80 open?
       nc -zv www.tgtdcl.gov.bd 443                # is port 443 open?
       whois tgtdcl.gov.bd                         # registration details
    ```

    A practical diagnostic order
    ```
       1. nslookup   - does the name resolve to an IP address?
       2. ping       - is the host reachable?
       3. curl -I    - is the web server answering?
       4. traceroute - if not, where along the path does it stop?
    ```

    (b) Create a folder inside a subdirectory
    ```bash
       mkdir parent/child                       # parent must already exist
       mkdir -p parent/child/grandchild         # -p creates the WHOLE path
    ```
    - `-p` is the key option. Without it:
    ```
       $ mkdir a/b/c
       mkdir: cannot create directory 'a/b/c': No such file or directory
    ```
    - With it, every missing parent is created silently, and it does not complain if the directory already exists.
    ```bash
       mkdir -p /home/user/projects/2026/reports
       mkdir -p documents/{2024,2025,2026}          # brace expansion - three folders
       mkdir -p project/{src,bin,doc,test}          # a whole project skeleton
       mkdir -m 755 -p parent/child                 # with permissions
       mkdir -pv a/b/c                              # verbose
    ```
    ```
       $ mkdir -pv a/b/c
       mkdir: created directory 'a'
       mkdir: created directory 'a/b'
       mkdir: created directory 'a/b/c'
    ```

    Verifying
    ```bash
       ls -R parent            # show the whole tree
       tree parent             # a nicer tree view, if installed
       pwd                     # confirm where you are
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | (a) Is the host reachable | `ping www.tgtdcl.gov.bd` |
    | (a) Is the website responding | `curl -I https://www.tgtdcl.gov.bd` |
    | (b) Folder inside a subdirectory | `mkdir -p parent/child` |

25. **Write a Linux command to revoke permission from no user but owner from a file “jdcl.txt”.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*

Answer: The requirement is that `nobody except the owner` has any permission on `jdcl.txt`.
    ```bash
       chmod 700 jdcl.txt
    ```
    ```
       7 = rwx  for the OWNER
       0 = ---  for the GROUP
       0 = ---  for OTHERS
    ```

    Symbolic equivalents
    ```bash
       chmod go-rwx jdcl.txt        # REMOVE all rights from group and others
       chmod go= jdcl.txt           # set group and others to nothing
       chmod u=rwx,go= jdcl.txt     # state all three explicitly
       chmod a-rwx,u+rwx jdcl.txt   # strip everything, then restore the owner
    ```

    Verification
    ```bash
       $ ls -l jdcl.txt
       -rwx------  1 rahim rahim  2048  Sep 4 10:30  jdcl.txt
        ^^^ ^^^^^^
        |   +------ group and others : NOTHING
        +---------- owner : rwx
    ```

    If the owner needs only read and write, not execute
    ```bash
       chmod 600 jdcl.txt
    ```
    ```
       -rw-------
    ```
    - `600` is the usual setting for a private data file; `700` is for a private script or directory that must also be executable or enterable.

    The permission arithmetic
    ```
       r = 4 , w = 2 , x = 1

       rwx = 4+2+1 = 7        r-- = 4
       rw- = 4+2   = 6        --- = 0
       r-x = 4+1   = 5
    ```

    Common permission settings, for context
    ```
       700   private script or directory - owner only
       600   private file - owner read/write     (e.g. ~/.ssh/id_rsa)
       644   public read, owner write            (normal documents)
       755   public read and execute, owner all  (programs, web directories)
       777   everyone everything                 (almost never appropriate)
    ```

    Related commands
    ```bash
       chmod -R 700 foldername       # apply to a whole directory tree
       chown rahim jdcl.txt          # change the owner
       chgrp accounts jdcl.txt       # change the group
       umask 077                     # make NEW files private by default
    ```

    - One caution: `root` bypasses every permission check, so `chmod 700` protects a file from other ordinary users but not from the system administrator. For genuine secrecy the file must be `encrypted`, for example with `gpg`.

26. **Linux এর ক্ষেত্রে User Creation এর কমান্ড লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The command is `useradd` (or `adduser` on Debian and Ubuntu).
    ```bash
       sudo useradd username
       sudo passwd username              # then set the password
    ```

    `useradd` — the low-level command, available on every distribution
    ```bash
       sudo useradd -m rahim                  # -m CREATES the home directory
       sudo useradd -m -s /bin/bash rahim     # also set the login shell
       sudo useradd -m -c "Rahim Uddin" rahim # add a full-name comment
       sudo useradd -m -G sudo,developers rahim   # add to extra groups
       sudo useradd -m -d /data/rahim rahim   # a custom home directory
       sudo useradd -e 2026-12-31 rahim       # an expiry date
       sudo useradd -r serviceacct            # a SYSTEM account, no home
    ```
    - `-m` matters: without it the home directory is not created, and the user logs in to a directory that does not exist.

    `adduser` — the friendly wrapper on Debian and Ubuntu
    ```bash
       sudo adduser rahim
    ```
    ```
       Adding user 'rahim' ...
       Creating home directory '/home/rahim' ...
       Enter new UNIX password:
       Retype new UNIX password:
       Full Name []: Rahim Uddin
       Room Number []:
       ...
       Is the information correct? [Y/n] Y
    ```
    - It creates the home directory, copies `/etc/skel`, sets the shell and prompts for the password — all in one interactive step.

    Setting the password
    ```bash
       sudo passwd rahim                 # set or change it
       passwd                            # change your own
       sudo passwd -l rahim              # LOCK the account
       sudo passwd -u rahim              # unlock it
       sudo passwd -e rahim              # force a change at next login
    ```

    Managing the account afterwards
    ```bash
       sudo usermod -aG sudo rahim       # ADD to a group (note the -a!)
       sudo usermod -s /bin/bash rahim   # change the login shell
       sudo usermod -l newname oldname   # rename the account
       sudo usermod -L rahim             # lock
       sudo userdel rahim                # delete, keeping the home directory
       sudo userdel -r rahim             # delete WITH the home directory
    ```
    - `usermod -G` without `-a` `replaces` the group list and silently removes the user from every other group. Always use `-aG`.

    Checking
    ```bash
       id rahim                     # uid, gid and group memberships
       groups rahim                 # group names only
       getent passwd rahim          # the account's entry
       cat /etc/passwd | grep rahim
       ls -la /home/rahim           # confirm the home directory
    ```

    The files involved
    ```
       /etc/passwd    account records : name, uid, gid, home, shell
       /etc/shadow    encrypted passwords and ageing rules (root only)
       /etc/group     group definitions
       /etc/skel      template files copied into every new home directory
    ```
    ```
       $ cat /etc/passwd | grep rahim
       rahim:x:1001:1001:Rahim Uddin:/home/rahim:/bin/bash
         |    |   |    |       |          |          |
       name  |  uid  gid    comment     home       shell
          password is in /etc/shadow
    ```

    Group commands
    ```bash
       sudo groupadd developers
       sudo usermod -aG developers rahim
       sudo gpasswd -d rahim developers      # remove from a group
       sudo groupdel developers
    ```

    - Short answer: `sudo useradd -m -s /bin/bash username` followed by `sudo passwd username`, or simply `sudo adduser username` on Debian and Ubuntu.

27. **Write Linux command for following question: a) Create a file apscl.txt in current location. b) Given permission to all read write and execute to the file apscl.txt c) Read first 7 lines from apscl.txt file d) Delete the file apscl.txt** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867-868 (ET: BUET)]*

Answer: (a) Create a file `apscl.txt` in the current location
    ```bash
       touch apscl.txt                    # create an empty file
    ```
    ```bash
       cat > apscl.txt                    # create and type contents, Ctrl+D to end
       echo "some text" > apscl.txt       # create with one line of text
       vi apscl.txt                       # create and edit
       > apscl.txt                        # create empty, or TRUNCATE if it exists
    ```
    - `touch` is the standard answer. It creates the file if it does not exist, and merely updates the timestamp if it does.

    (b) Give read, write and execute permission to all
    ```bash
       chmod 777 apscl.txt
    ```
    ```bash
       chmod a+rwx apscl.txt              # symbolic equivalent
       chmod ugo+rwx apscl.txt            # the same, spelled out
    ```
    ```
       7 = 4+2+1 = rwx    ->   owner 7 , group 7 , others 7

       $ ls -l apscl.txt
       -rwxrwxrwx  1 rahim rahim  0  Sep 4 10:30  apscl.txt
    ```
    - Worth stating: `777` is almost never appropriate in practice. It lets any user on the system modify or replace the file, which is a serious security hole. `755` or `644` is normally correct.

    (c) Read the first 7 lines
    ```bash
       head -7 apscl.txt
    ```
    ```bash
       head -n 7 apscl.txt                # the explicit form
       sed -n '1,7p' apscl.txt            # using sed
       awk 'NR <= 7' apscl.txt            # using awk
       tail -7 apscl.txt                  # the LAST 7 lines, for contrast
    ```

    (d) Delete the file
    ```bash
       rm apscl.txt
    ```
    ```bash
       rm -i apscl.txt                    # ask before deleting - safest
       rm -f apscl.txt                    # force, no prompt, no error if absent
       unlink apscl.txt                   # removes exactly one file
    ```
    - There is no recycle bin. A deleted file is gone.

    All four together
    ```bash
       $ touch apscl.txt
       $ chmod 777 apscl.txt
       $ ls -l apscl.txt
       -rwxrwxrwx 1 rahim rahim 0 Sep  4 10:30 apscl.txt
       $ head -7 apscl.txt
       $ rm apscl.txt
       $ ls apscl.txt
       ls: cannot access 'apscl.txt': No such file or directory
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | (a) Create the file | `touch apscl.txt` |
    | (b) Full permission to everyone | `chmod 777 apscl.txt` |
    | (c) First 7 lines | `head -7 apscl.txt` |
    | (d) Delete the file | `rm apscl.txt` |

28. **How do you define bash?** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*

Answer: `Bash` stands for `Bourne Again SHell`. It is a `command-line interpreter` — a program that reads the commands a user types, interprets them, and asks the kernel to carry them out.

    - It is the `default shell` on most Linux distributions, written by Brian Fox in 1989 as a free replacement for the original `Bourne shell (sh)`. The name is a pun on that ancestry.

    What a shell is
    ```
       USER
         |  types a command
         v
       SHELL (bash)  - interprets it, expands wildcards and variables,
         |             sets up pipes and redirection
         v
       KERNEL        - actually creates processes and touches the hardware
         |
         v
       HARDWARE
    ```
    - The shell is the `interface` between the user and the kernel. It is an ordinary program, not part of the operating system itself.

    Two ways bash is used
    ```
       INTERACTIVE : the user types commands at a prompt

       SCRIPTING   : commands are written in a file and run as a program

            #!/bin/bash
            for f in *.txt; do
                echo "Processing $f"
            done
    ```
    - The first line, `#!/bin/bash`, is the `shebang`; it tells the kernel which interpreter to use.

    Main features
    ```
       Command execution and PATH searching
       Variables and environment variables   :  NAME="Rahim" ; echo $NAME
       Wildcards (globbing)                  :  *.txt , file? , [a-z]*
       Pipes                                 :  ls -l | grep ".txt"
       Redirection                           :  > , >> , < , 2>
       Command substitution                  :  today=$(date)
       Control structures                    :  if , for , while , case
       Functions
       Job control                           :  &  , fg , bg , jobs
       Command history                       :  history , !! , Ctrl+R
       Tab completion
       Aliases                               :  alias ll='ls -la'
       Startup files                         :  ~/.bashrc , ~/.bash_profile
    ```

    A short script showing several of them
    ```bash
    #!/bin/bash

    NAME="Rahim"                          # variable
    echo "Hello, $NAME"                   # variable expansion

    for file in *.txt                     # loop with a wildcard
    do
        lines=$(wc -l < "$file")          # command substitution
        if [ "$lines" -gt 100 ]; then     # condition
            echo "$file is large: $lines lines"
        fi
    done
    ```

    Other shells, for comparison
    ```
       sh    Bourne shell        - the original, 1977
       bash  Bourne Again Shell  - the Linux default
       csh   C shell             - C-like syntax
       ksh   Korn shell          - a superset of sh
       zsh   Z shell             - very configurable; the macOS default since 2019
       fish  Friendly shell      - modern, not POSIX compatible
    ```
    ```bash
       echo $SHELL          # which shell you are using
       cat /etc/shells      # which shells are installed
       chsh -s /bin/bash    # change your login shell
    ```

    - The essential definition to state: bash is a `Unix shell and command language` that acts as the interface between the user and the kernel, usable both `interactively` at a prompt and as a `scripting language` for automating tasks.

29. **Linux Command: Write a code for listing home directory files with all details and human readable size got to Home directory, list directory files with 10-15 are display only 10^{\text{th}} to 15^{\text{th}} lines of words of them. Write the instructions in a way that they execute together and shows the result.** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 878 (ET: BUET)]*

Answer: The requirement is a `single command line` that goes to the home directory, lists its files with full details and human-readable sizes, and then shows only the 10th to 15th lines of that listing.
    ```bash
       cd ~ && ls -lh | sed -n '10,15p'
    ```

    Breaking it down
    ```
       cd ~            go to the HOME directory
       &&              run the next command only if this one succeeded
       ls -lh          long listing (-l) with human-readable sizes (-h)
       |               pipe the listing into the next command
       sed -n '10,15p' print only lines 10 to 15
    ```

    Sample output
    ```
       $ cd ~ && ls -lh | sed -n '10,15p'
       -rw-r--r--  1 rahim rahim  15K Sep  4 09:15 report.txt
       drwxr-xr-x  2 rahim rahim 4.0K Sep  4 10:30 scripts
       -rwxr-xr-x  1 rahim rahim 1.0K Sep  4 10:30 setup.sh
       -rw-r--r--  1 rahim rahim 2.3M Sep  3 18:22 backup.tar.gz
       drwxr-xr-x 5 rahim rahim 4.0K Sep  2 11:40 projects
       -rw-r--r--  1 rahim rahim  856 Sep  1 08:05 notes.md
    ```

    Equivalent ways to select the line range
    ```bash
       cd ~ && ls -lh | head -15 | tail -6      # first 15 lines, last 6 of those
       cd ~ && ls -lh | awk 'NR >= 10 && NR <= 15'
       cd ~ && ls -alh | sed -n '10,15p'         # including hidden files
    ```

    Note about `head -15 | tail -6`
    ```
       Lines 10 to 15 inclusive is SIX lines (10,11,12,13,14,15),
       so tail must take 6, not 5. Getting this off by one is the
       commonest mistake in such questions.
    ```

    Joining commands on one line — the three separators
    ```bash
       cmd1 ; cmd2         run cmd2 REGARDLESS of whether cmd1 succeeded
       cmd1 && cmd2        run cmd2 ONLY IF cmd1 succeeded  (exit status 0)
       cmd1 || cmd2        run cmd2 ONLY IF cmd1 FAILED
    ```
    - `&&` is the right choice here: if `cd ~` fails there is no point listing anything.

    Useful `ls` options in this context
    ```
       -l   long format : permissions, links, owner, group, size, date
       -h   human-readable sizes : 1.0K , 2.3M , 4.7G
       -a   include hidden files
       -t   sort by modification time, newest first
       -S   sort by size, largest first
       -r   reverse the order
    ```

    - Point worth stating: `ls -lh` prints a `total` line first, so the numbering used by `sed` includes it. If the intention is the 10th to 15th `files`, the total line must be skipped — for example `ls -lh | tail -n +2 | sed -n '10,15p'`.

30. **(i) Linux command for showing all files including the hidden files inside the home directory.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*

Answer: The command is `ls -a` run in the home directory.
    ```bash
       ls -a ~
    ```
    ```bash
       cd ~ && ls -a               # go home first, then list
       ls -a /home/username        # by explicit path
       ls -la ~                    # with full details
       ls -alh ~                   # with human-readable sizes
       ls -A ~                     # all except . and ..
    ```

    What counts as hidden
    - A file or directory whose name `begins with a dot`. There is no hidden attribute as in Windows — the leading dot is the entire mechanism.
    ```
       .bashrc   .profile   .ssh/   .config/   .gitconfig   .cache/
    ```

    Example
    ```
       $ ls ~
       Desktop  Documents  Downloads  Pictures  script.sh

       $ ls -a ~
       .   .bash_history  .config   .profile  Documents  Pictures
       ..  .bashrc        .gitconfig  .ssh    Downloads  script.sh
                                              Desktop

       $ ls -la ~
       total 56
       drwxr-xr-x 12 rahim rahim 4096 Sep  4 10:30 .
       drwxr-xr-x  3 root  root  4096 Aug  1 09:00 ..
       -rw-------  1 rahim rahim 3200 Sep  4 10:25 .bash_history
       -rw-r--r--  1 rahim rahim  220 Aug  1 09:00 .bashrc
       drwx------  2 rahim rahim 4096 Sep  2 14:10 .ssh
       drwxr-xr-x  2 rahim rahim 4096 Sep  1 11:00 Documents
    ```
    ```
       .    the CURRENT directory
       ..   the PARENT directory

       Use  ls -A  to suppress these two, which is usually what is wanted.
    ```

    Ways of naming the home directory
    ```bash
       ls -a ~                     # the tilde shorthand
       ls -a $HOME                 # the environment variable
       ls -a /home/rahim           # the explicit path
       cd && ls -a                 # 'cd' with no argument goes home
    ```

    Listing only the hidden entries
    ```bash
       ls -d ~/.*                  # only entries beginning with a dot
       ls -A ~ | grep "^\."        # the same, filtered
    ```

    Counting them
    ```bash
       ls -A ~ | wc -l             # how many entries in total
       ls -d ~/.* | wc -l          # how many hidden entries
    ```

    - Short answer: `ls -a ~` — or `ls -la ~` when the details are wanted as well.

31. **(ii) Linux command for showing page size, disk space in a human-readable format.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*

Answer: Two separate things are asked for: the memory `page size`, and the `disk space` in human-readable form.

    Page size
    ```bash
       getconf PAGESIZE            # the standard command
       getconf PAGE_SIZE           # the same
    ```
    ```
       $ getconf PAGESIZE
       4096
    ```
    - The answer is in bytes, so `4096` means a `4 KB` page — the usual value on x86 and x86-64 Linux.
    ```bash
       pagesize                    # a shorter equivalent, where available
       grep -i pagesize /proc/meminfo
    ```

    Disk space in a human-readable format
    ```bash
       df -h
    ```
    ```
       Filesystem      Size  Used Avail Use% Mounted on
       /dev/sda2       100G   45G   50G  48% /
       /dev/sda3       399G  120G  259G  32% /home
       tmpfs           7.8G  1.2M  7.8G   1% /run
    ```
    ```
       df    "disk free" - reports FILESYSTEM usage
       -h    human readable : K , M , G , T instead of raw blocks
    ```
    ```bash
       df -h                       # all mounted filesystems
       df -h /home                 # one filesystem
       df -Th                      # also show the filesystem TYPE
       df -i                       # inode usage instead of blocks
       df -h --total               # add a grand total line
    ```

    The related command for directory sizes
    ```bash
       du -h foldername            # size of each item inside it
       du -sh foldername           # SUMMARY - just the total
       du -sh *                    # size of everything in the current directory
       du -sh * | sort -rh | head  # the ten largest, biggest first
    ```
    ```
       df  =  how much of the FILESYSTEM is used
       du  =  how much space a DIRECTORY occupies

       They disagree quite often, usually because a deleted file is still
       held open by a running process.
    ```

    Memory, if that was the intention instead
    ```bash
       free -h                     # RAM and swap, human readable
       cat /proc/meminfo           # the kernel's detailed view
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | Page size | `getconf PAGESIZE` |
    | Disk space, human readable | `df -h` |
    | Size of a directory | `du -sh foldername` |
    | Memory, human readable | `free -h` |

    - Why the page size matters: it is the unit in which the operating system allocates memory and moves data between RAM and the swap area. A larger page reduces the number of page-table entries and TLB misses, but wastes more memory to internal fragmentation. Linux also supports `huge pages` of 2 MB or 1 GB for databases and virtual machines.

32. **A home directory called SGFL exists on your computer. Write a Linux command to create a link called “SGFL-Link” in the home directory.** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*

Answer: The command is `ln -s`.
    ```bash
       ln -s ~/SGFL ~/SGFL-Link
    ```
    - `ln` creates a link; `-s` makes it `symbolic` (a soft link), which is what is needed for a directory.

    The general form
    ```
       ln -s  <target>  <link name>
              ^          ^
              what it    the new name
              points to  being created
    ```

    Variants
    ```bash
       ln -s /home/user/SGFL /home/user/SGFL-Link      # explicit full paths
       cd ~ && ln -s SGFL SGFL-Link                    # from inside the home dir
       ln -sf ~/SGFL ~/SGFL-Link                       # force - replace an
                                                       # existing link
       ln -sv ~/SGFL ~/SGFL-Link                       # verbose
    ```

    Verification
    ```bash
       $ ls -l ~/SGFL-Link
       lrwxrwxrwx 1 rahim rahim 15 Sep  4 10:30 SGFL-Link -> /home/rahim/SGFL
       ^                                                  ^^
       'l' = symbolic link                                points to
    ```
    ```bash
       readlink SGFL-Link          # show what it points to
       readlink -f SGFL-Link       # resolve to the final absolute path
       cd SGFL-Link                # entering the link enters the real directory
    ```

    Symbolic link versus hard link
    ```bash
       ln -s target linkname       # SYMBOLIC (soft) link
       ln target linkname          # HARD link
    ```

    | Point | Symbolic link | Hard link |
    |---|---|---|
    | What it stores | A `path` to the target | Another `name` for the same inode |
    | Works on directories | `Yes` | `No` (not permitted) |
    | Works across filesystems | `Yes` | `No` |
    | If the target is deleted | Becomes a broken link | The data survives until the last link goes |
    | Inode number | Its own | The same as the target |
    | Size | The length of the path string | The size of the file |
    | Shown by `ls -l` | `l` and an arrow `->` | Looks like an ordinary file |

    - A directory can only be linked `symbolically`. Hard links to directories are forbidden, because they would allow loops in the filesystem tree that `fsck` could not resolve.

    Removing a link
    ```bash
       rm SGFL-Link                # removes the LINK only, never the target
       unlink SGFL-Link            # the same
    ```
    - Note the trap: `rm SGFL-Link/` with a trailing slash may act on the target's contents on some systems. Always remove a link without the slash.

    Everyday uses
    ```bash
       ln -s /var/www/html ~/www                    # a shortcut to a long path
       ln -s /usr/bin/python3.11 /usr/bin/python    # a version-independent name
       ln -s /mnt/backup/2026 ~/current-backup      # a pointer that can be moved
    ```
    - This is how Linux keeps `/usr/bin/python` pointing at whichever version is current: only the link is changed, and every script that calls `python` follows it.

33. **Write Shell command which make a folder name ‘A’ with read permission access only.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*

Answer: The folder must be created and then given `read permission only`.
    ```bash
       mkdir A && chmod 444 A
    ```
    - Or as two separate commands:
    ```bash
       mkdir A
       chmod 444 A
    ```
    ```
       4 = r--   read only, for owner, group and others
    ```

    Verification
    ```bash
       $ ls -ld A
       dr--r--r--  2 rahim rahim 4096 Sep  4 10:30 A
       ^^^^^^^^^^
       d = directory , then r-- r-- r--
    ```
    - `ls -ld` shows the directory's `own` entry rather than its contents, which is what is wanted here.

    An important caution about directories
    ```
       For a DIRECTORY the permission bits mean something different:

            r  = list the names inside it
            w  = create or delete files inside it
            x  = ENTER it (cd into it) and access files by name

       With 444 the directory can be LISTED but not ENTERED :

            $ ls A          works
            $ cd A          Permission denied
            $ ls -l A       cannot stat the files - shows ? for every field
    ```
    - So a "read-only directory" that is actually usable normally needs the execute bit as well:
    ```bash
       chmod 555 A          # r-x for everyone : can list AND enter, cannot write
       chmod 500 A          # owner can list and enter, nobody else anything
    ```
    - `555` is almost always what is intended by "read permission access only" for a folder.

    Creating it with the permission in one step
    ```bash
       mkdir -m 444 A       # create directly with mode 444
       mkdir -m 555 A       # create read and enter, no write
    ```

    Symbolic forms
    ```bash
       chmod a=r A          # everyone gets read only
       chmod a-wx,a+r A     # strip write and execute, add read
       chmod ugo=r A        # spelled out
    ```

    The permission arithmetic
    ```
       r = 4 , w = 2 , x = 1

       r-- = 4        r-x = 5        rwx = 7
       rw- = 6        r-x = 5        --- = 0
    ```

    Related commands
    ```bash
       ls -ld A                 # show the directory's own permissions
       chmod -R 444 A           # apply to everything INSIDE it as well
       chown rahim:rahim A      # change ownership
       stat -c "%A %a %n" A     # e.g. "dr--r--r-- 444 A"
    ```

    - Answer to state: `mkdir A && chmod 444 A` for literal read-only, adding that `chmod 555 A` is the practically useful form, because without the execute bit the folder cannot be entered at all.

34. **Write Shell command which copy folder ‘A’ all information into folder ‘P’. Folder ‘A’ and folder ‘P’s parent folder is same.** *[Janata Bank Assistant System Administrator 2021 compact it 938-939 (ET: N/A)]*

Answer: Both folders share the same parent, so the copy is a simple recursive `cp`.
    ```bash
       cp -r A/* P/
    ```
    - This copies everything `inside` A into P, without creating an `A` folder inside P.

    The distinction that matters
    ```bash
       cp -r A P            # creates  P/A/...      - A itself goes INSIDE P
       cp -r A/* P/         # copies the CONTENTS of A directly into P
       cp -r A/. P/         # the same, and it also catches HIDDEN files
    ```
    - `A/*` misses files whose names begin with a dot, because the shell's `*` does not match them. `A/.` copies everything including hidden files, so it is the safer form:
    ```bash
       cp -r A/. P/
    ```

    Preserving attributes
    ```bash
       cp -a A/. P/         # ARCHIVE mode : preserves permissions, ownership,
                            # timestamps and symbolic links. Usually the right
                            # choice for "copy all information".
    ```
    - Since the question says "all information", `cp -a` is the better answer than plain `cp -r`.

    Useful options
    ```bash
       cp -rv A/. P/        # verbose - list each file as it is copied
       cp -ri A/. P/        # interactive - ask before overwriting
       cp -ru A/. P/        # update - copy only files that are newer
       cp -rp A/. P/        # preserve mode, ownership and timestamps
    ```

    Using `rsync` instead, which is better for large trees
    ```bash
       rsync -av A/ P/                    # note the trailing slash on A/
       rsync -av --progress A/ P/         # show progress
       rsync -av --delete A/ P/           # make P an exact MIRROR of A
    ```
    - `rsync` transfers only what has changed and can resume after an interruption, so it is the standard tool for backups.

    The trailing-slash rule, which catches everyone
    ```
       rsync -av A  P/      ->  creates  P/A/...
       rsync -av A/ P/      ->  copies the CONTENTS of A into P
    ```

    Verification
    ```bash
       ls -la P                     # check the result
       diff -r A P                  # confirm the two trees are identical
       du -sh A P                   # compare the sizes
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | Copy A's contents into P | `cp -r A/* P/` |
    | Including hidden files | `cp -r A/. P/` |
    | Preserving all attributes | `cp -a A/. P/` |
    | Copy the folder A itself into P | `cp -r A P/` |
    | Large trees, resumable | `rsync -av A/ P/` |

35. **৩. লিনাক্স এর প্রিন্ট কমান্ডটি লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The Linux print command is `lpr` (or `lp`).
    ```bash
       lpr filename.txt              # send a file to the default printer
       lp filename.txt               # the System V equivalent
    ```

    `lpr` — the BSD-style command
    ```bash
       lpr document.pdf                    # print to the default printer
       lpr -P HP_LaserJet document.pdf     # choose a printer
       lpr -# 3 document.pdf               # print 3 copies
       lpr -o sides=two-sided-long-edge f  # double sided
    ```

    `lp` — the System V style command
    ```bash
       lp document.pdf
       lp -d HP_LaserJet document.pdf      # choose a printer
       lp -n 3 document.pdf                # 3 copies
       lp -o media=A4 document.pdf         # paper size
    ```

    Managing the print queue
    ```bash
       lpq                    # show the queue for the default printer
       lpq -P HP_LaserJet     # for a named printer
       lpstat -p              # printer status
       lpstat -a              # which printers are accepting jobs
       lprm 42                # remove job number 42
       lprm -                 # remove all of your own jobs
       cancel 42              # the System V equivalent of lprm
    ```
    ```
       $ lpq
       HP_LaserJet is ready
       Rank    Owner   Job     File(s)              Total Size
       1st     rahim   42      report.pdf           245760 bytes
    ```

    Printing formatted text
    ```bash
       pr -h "Monthly Report" data.txt | lpr    # add a header and paginate
       a2ps document.txt                        # pretty-print text to PostScript
       enscript -2r file.txt                    # two columns, landscape
    ```

    The printing system underneath
    ```
       CUPS  - the Common Unix Printing System - is what actually handles
               printing on Linux. lpr and lp are its front ends.

       systemctl status cups        # is the print service running?
       lpadmin -p name -E -v uri    # add a printer
       http://localhost:631         # the CUPS web interface
    ```

    Related meaning of "print"
    - If the question means printing `to the screen` rather than to a printer, the commands are:
    ```bash
       echo "text"           # print a line
       printf "%s\n" "text"  # formatted print
       cat filename          # print a whole file
       pwd                   # print the working directory
    ```

    - Short answer: `lpr filename` or `lp filename` for a printer, and `echo` / `cat` for printing to the terminal. Which is meant is usually clear from the paper's other questions.

36. **৬. ফোল্ডার রিমুভ করার জন্য নিচেরর কোনটি লিনাক্স কমান্ড হিসেবে ব্যবহৃত হয়?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The command to remove a folder is `rmdir` for an empty one, and `rm -r` for one that has contents.
    ```bash
       rmdir foldername             # ONLY works if the folder is EMPTY
       rm -r foldername             # removes the folder AND everything inside
       rm -rf foldername            # force, without any prompts
    ```

    `rmdir` — for an empty directory only
    ```bash
       rmdir myfolder
       rmdir -p a/b/c               # remove c, then b, then a, if each becomes empty
       rmdir dir1 dir2 dir3         # several at once
    ```
    ```
       $ rmdir myfolder
       rmdir: failed to remove 'myfolder': Directory not empty
    ```
    - This failure is its safety feature: `rmdir` cannot destroy data by accident.

    `rm -r` — for a directory with contents
    ```bash
       rm -r myfolder               # recursive; may prompt for protected files
       rm -rf myfolder              # force : no prompts, no error if absent
       rm -ri myfolder              # ask before EVERY deletion - safest
       rm -rv myfolder              # verbose : list what is removed
    ```
    ```
       -r  recursive - descend into the directory
       -f  force     - never prompt, ignore missing files
       -i  interactive - confirm each removal
       -v  verbose
    ```

    The danger of `rm -rf`
    ```
       There is NO recycle bin in Linux. A deleted file is gone.

       rm -rf /              destroys the entire system
       rm -rf / home         destroys the system - note the stray SPACE
       rm -rf ~              wipes your whole home directory
       rm -rf .*             can escape upward through ..
    ```
    - Safe habits: run `ls foldername` first to see what will go, use an absolute path, use `rm -ri` when unsure, and never run `rm -rf` with a variable that might be empty — `rm -rf "$DIR"/` becomes `rm -rf /` if `DIR` is unset.

    Removing by pattern, more safely
    ```bash
       find . -type d -name "temp*" -exec rm -r {} +      # inspect first with -print
       find . -type d -empty -delete                      # only empty directories
    ```

    Related commands
    ```bash
       rm filename                  # remove a single file
       rm -i filename               # ask first
       rm *.txt                     # remove by wildcard
       unlink filename              # remove exactly one file
       trash-put filename           # move to trash, if trash-cli is installed
    ```

    Summary

    | Situation | Command |
    |---|---|
    | Empty folder | `rmdir foldername` |
    | Folder with contents | `rm -r foldername` |
    | Force, no prompts | `rm -rf foldername` |
    | Confirm each deletion | `rm -ri foldername` |

    - Short answer: `rmdir` for an empty folder, `rm -r` (or `rm -rf`) for one with files in it.

37. **৭. ফাইল কপি করার জন্য লিনাক্স কমান্ড কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The Linux command to copy a file is `cp`.
    ```bash
       cp source destination
    ```

    Examples
    ```bash
       cp file.txt backup.txt                  # copy to a new name
       cp file.txt /home/user/documents/       # copy into another directory
       cp file1.txt file2.txt /backup/         # copy several files at once
       cp *.txt /backup/                       # copy by wildcard
    ```

    Copying a directory
    ```bash
       cp -r foldername /destination/          # RECURSIVE - required for a folder
       cp -a foldername /destination/          # archive mode : also preserves
                                               # permissions, ownership and times
    ```
    - Without `-r`, `cp` refuses:
    ```
       cp: -r not specified; omitting directory 'foldername'
    ```

    Useful options
    ```
       -r , -R   recursive - needed to copy a directory
       -a        archive - preserves everything (implies -r -p and keeps links)
       -i        interactive - ask before overwriting
       -n        never overwrite an existing file
       -u        update - copy only if the source is newer
       -v        verbose - print each file as it is copied
       -p        preserve mode, ownership and timestamps
       -l        make a hard link instead of copying
       -s        make a symbolic link instead of copying
    ```
    ```bash
       cp -iv report.txt /backup/          # ask first, and say what was done
       cp -au /data/. /backup/             # incremental archive copy
    ```

    Copying to another machine
    ```bash
       scp file.txt user@server:/home/user/         # over SSH
       scp -r folder user@server:/home/user/        # a whole directory
       rsync -av folder/ user@server:/backup/       # efficient and resumable
    ```

    The trailing-slash subtlety
    ```bash
       cp -r A  B/          ->  creates  B/A/...
       cp -r A/* B/         ->  copies the CONTENTS of A into B
       cp -r A/. B/         ->  the same, and it also catches HIDDEN files
    ```

    Verification
    ```bash
       ls -l /backup/                # check the result
       diff file.txt backup.txt      # confirm the copies are identical
       md5sum file.txt backup.txt    # compare checksums
    ```

    Related commands
    ```
       cp     copy
       mv     move or rename
       rm     delete
       ln     create a link
       rsync  synchronise, only transferring what changed
    ```

    - Short answer: `cp source destination`, adding `-r` for a directory and `-a` when all attributes must be preserved.

38. **ফাইল কপি করার লিনাক্স/ইউনিক্স কমান্ড কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The Linux and Unix command to copy a file is `cp`.
    ```bash
       cp source destination
    ```

    Basic use
    ```bash
       cp file.txt backup.txt                 # copy to a new name
       cp file.txt /home/user/documents/      # copy into another directory
       cp *.txt /backup/                      # copy by wildcard
       cp file1 file2 file3 /backup/          # several files into one directory
    ```

    Copying a directory
    ```bash
       cp -r foldername /destination/         # RECURSIVE - required for a folder
       cp -a foldername /destination/         # archive : also preserves
                                              # permissions, ownership and times
    ```

    Important options
    ```
       -r , -R   recursive, for directories
       -a        archive mode - preserves everything
       -i        interactive - ask before overwriting
       -n        never overwrite
       -u        update - only if the source is newer
       -v        verbose
       -p        preserve mode, ownership and timestamps
    ```

    Copying between machines
    ```bash
       scp file.txt user@server:/home/user/            # over SSH
       scp -r folder user@server:/home/user/           # a whole directory
       rsync -av folder/ user@server:/backup/          # only what changed
    ```

    Related file commands
    ```
       cp     copy a file or directory
       mv     move or rename
       rm     delete
       ln     create a link
       touch  create an empty file
       cat    display or concatenate
    ```

    Verification
    ```bash
       ls -l /backup/                     # check the result
       diff file.txt backup.txt           # confirm they are identical
       md5sum file.txt backup.txt         # compare checksums
    ```

    - Point worth noting: `cp` overwrites the destination `silently` if it already exists. Use `cp -i` to be prompted, or `cp -n` never to overwrite. Many administrators keep `alias cp='cp -i'` in their `.bashrc` for exactly this reason.

    - Short answer: `cp source destination`, with `-r` added for a directory.

39. **২. নেটওয়ার্ক কানেক্টিভিটি টেস্ট করার জন্য লিনাক্স কমান্ড লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The command to test network connectivity is `ping`.
    ```bash
       ping hostname_or_IP
    ```

    Examples
    ```bash
       ping google.com                # test by hostname
       ping 8.8.8.8                   # test by IP address
       ping -c 4 google.com           # send only 4 packets, then stop
       ping -i 2 google.com           # one packet every 2 seconds
       ping -s 1000 google.com        # 1000-byte packets
       ping -W 2 google.com           # wait at most 2 seconds for a reply
       ping6 ipv6.google.com          # IPv6
    ```
    - On Linux `ping` runs until stopped with `Ctrl + C`, unlike Windows, where it sends four packets by default. That is why `-c 4` is normally added.

    Sample output
    ```
       PING google.com (142.250.196.14) 56(84) bytes of data.
       64 bytes from 142.250.196.14: icmp_seq=1 ttl=115 time=12.3 ms
       64 bytes from 142.250.196.14: icmp_seq=2 ttl=115 time=11.8 ms
       64 bytes from 142.250.196.14: icmp_seq=3 ttl=115 time=12.1 ms

       --- google.com ping statistics ---
       3 packets transmitted, 3 received, 0% packet loss, time 2003ms
       rtt min/avg/max/mdev = 11.8/12.06/12.3/0.21 ms
    ```
    ```
       How to read it :
          0% packet loss    -> the link is healthy
          time = 12 ms      -> the round-trip delay
          ttl  = 115        -> hops remaining; hints at the distance
          100% packet loss  -> unreachable, or ICMP is being blocked
    ```

    How it works
    - `ping` sends an `ICMP Echo Request` and waits for an `ICMP Echo Reply`. It tests three things at once: name resolution, reachability and round-trip time.

    Other connectivity commands
    ```bash
       traceroute host             # every router along the path
       tracepath host              # the same, without needing root
       mtr host                    # traceroute + ping, live and continuous
       nslookup host               # does the name resolve?
       dig host                    # detailed DNS query
       curl -I https://site        # is the WEB SERVICE answering?
       telnet host 80              # is a particular port open?
       nc -zv host 443             # port check with netcat
       ip a                        # local interfaces and addresses
       ip route                    # the routing table, including the gateway
       ss -tuln                    # listening ports on this machine
    ```

    A practical diagnostic order
    ```
       1. ip a                 - does this machine have an IP address?
       2. ping 192.168.1.1     - can it reach its own gateway?
       3. ping 8.8.8.8         - can it reach the internet by IP?
       4. ping google.com      - does DNS work?
       5. traceroute google.com- where does the path break?
    ```
    - Each step isolates one layer. If step 3 works but step 4 fails, the fault is DNS, not connectivity.

    - Caution worth stating: many servers and firewalls `block ICMP`, so a failed ping does not always mean the host is down. `curl -I` or `nc -zv` on the actual service port is a more reliable test in that case.

40. **৩. IP Address বের করার জন্য লিনাক্স কমান্ড লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The modern command is `ip addr show`.
    ```bash
       ip addr show                # full details
       ip a                        # short form
       ip -4 a                     # IPv4 only
       ip -br a                    # brief, one line per interface
    ```
    ```
       $ ip -br a
       lo               UNKNOWN        127.0.0.1/8 ::1/128
       eth0             UP             192.168.1.15/24
       wlan0            DOWN
    ```

    Other ways
    ```bash
       hostname -I                 # just the IP addresses, space separated
       hostname -i                 # the primary address
       ifconfig                    # older, from net-tools; may not be installed
       ifconfig eth0               # one interface
       ip route get 1.1.1.1        # shows which address is used to reach the net
       nmcli device show           # NetworkManager's view
    ```
    ```
       $ hostname -I
       192.168.1.15 172.17.0.1

       $ ip route get 1.1.1.1
       1.1.1.1 via 192.168.1.1 dev eth0 src 192.168.1.15
                                            ^^^^^^^^^^^^
                                            the address actually in use
    ```

    Finding the PUBLIC IP address
    ```bash
       curl ifconfig.me
       curl ipinfo.io/ip
       curl -s https://api.ipify.org
       dig +short myip.opendns.com @resolver1.opendns.com
    ```
    - The `ip a` command shows the machine's `private` address behind NAT. The public address seen by the internet is different, which is why these external services are used.

    Reading `ip addr show` output
    ```
       2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
           link/ether 08:00:27:4e:66:a1 brd ff:ff:ff:ff:ff:ff
           inet 192.168.1.15/24 brd 192.168.1.255 scope global eth0
           inet6 fe80::a00:27ff:fe4e:66a1/64 scope link
           ^^^^                                ^^^^^
           IPv4 address and prefix             IPv6 link-local
           link/ether = the MAC address
    ```

    The `ip` command family, which replaced `net-tools`
    ```
       ip addr        replaces  ifconfig
       ip route       replaces  route
       ip neigh       replaces  arp
       ss             replaces  netstat
    ```
    ```bash
       ip route show               # the routing table and default gateway
       ip neigh show               # the ARP cache
       ss -tuln                    # listening TCP and UDP ports
       ip link show                # interfaces and their MAC addresses
    ```

    Setting an address manually
    ```bash
       sudo ip addr add 192.168.1.100/24 dev eth0
       sudo ip link set eth0 up
       sudo dhclient eth0                          # request one by DHCP
    ```

    - Short answer: `ip addr show` (or `ip a`). On older systems `ifconfig` does the same, and `hostname -I` is the quickest way to get just the address.

41. **Write down Linux command: i. Display current directory folder and file. ii. Create a folder name “DPDC”. iii. Remove a file like as “DPDC2”. iv. A file name is “myFile”; Rename the file name to “DPDC2.txt”. v. Give permission to a file so that anyone can read, write and executive that file.** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*

Answer: i. Display the files and folders in the current directory
    ```bash
       ls                     # names only
       ls -l                  # long listing with details
       ls -la                 # including hidden files
       ls -lh                 # human-readable sizes
       pwd                    # show WHICH directory you are in
    ```

    ii. Create a folder named `DPDC`
    ```bash
       mkdir DPDC
       mkdir -p /home/user/DPDC          # create the whole path if needed
       mkdir -m 755 DPDC                 # create with specific permissions
    ```

    iii. Remove a file named `DPDC2`
    ```bash
       rm DPDC2                # remove a FILE
       rm -i DPDC2             # ask before deleting - safest
       rm -f DPDC2             # force, no prompt

       rm -r DPDC2             # if DPDC2 is a DIRECTORY
       rmdir DPDC2             # if it is an EMPTY directory
    ```

    iv. Rename `myFile` to `DPDC2.txt`
    ```bash
       mv myFile DPDC2.txt
    ```
    ```bash
       mv -i myFile DPDC2.txt       # ask before overwriting
       mv -v myFile DPDC2.txt       # verbose
    ```
    - Linux has no separate rename command. `mv` serves as both move and rename, because renaming is simply moving a file to a new name in the same directory.

    v. Give permission so that anyone can read, write and execute the file
    ```bash
       chmod 777 DPDC2.txt
    ```
    ```bash
       chmod a+rwx DPDC2.txt        # symbolic equivalent
       chmod ugo+rwx DPDC2.txt      # spelled out
    ```
    ```
       7 = 4+2+1 = rwx        ->   owner 7 , group 7 , others 7

       $ ls -l DPDC2.txt
       -rwxrwxrwx  1 rahim rahim  0  Sep 4 10:30  DPDC2.txt
    ```
    - Worth stating: `777` is a serious security risk on a multi-user system, because any account can modify or replace the file. `755` or `644` is normally correct.

    All five in sequence
    ```bash
       $ ls -l                       # i
       $ mkdir DPDC                  # ii
       $ rm DPDC2                    # iii
       $ mv myFile DPDC2.txt         # iv
       $ chmod 777 DPDC2.txt         # v
       $ ls -l DPDC2.txt
       -rwxrwxrwx 1 rahim rahim 0 Sep  4 10:30 DPDC2.txt
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | i. Display current directory contents | `ls -l` |
    | ii. Create folder DPDC | `mkdir DPDC` |
    | iii. Remove file DPDC2 | `rm DPDC2` |
    | iv. Rename myFile to DPDC2.txt | `mv myFile DPDC2.txt` |
    | v. Full permission to everyone | `chmod 777 DPDC2.txt` |

42. **A bash shell script using for loop to give output of given pattern:** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035 (ET: BUET)]*

Answer: The question is `incomplete` — the pattern the script should produce was printed as a figure and is not present in the text. The three patterns that appear in such papers are given below, each with a `for` loop, so the method covers whichever was intended.

    Pattern 1 — increasing right triangle
    ```
       *
       * *
       * * *
       * * * *
       * * * * *
    ```
    ```bash
    #!/bin/bash

    read -p "Enter number of rows: " n

    for (( i=1; i<=n; i++ ))
    do
        for (( j=1; j<=i; j++ ))
        do
            echo -n "* "
        done
        echo                       # newline at the end of each row
    done
    ```
    ```
       The OUTER loop controls the ROWS.
       The INNER loop controls how many stars are printed in that row.
       echo -n suppresses the newline, so stars stay on one line.
    ```

    Pattern 2 — decreasing (inverted) triangle
    ```
       * * * * *
       * * * *
       * * *
       * *
       *
    ```
    ```bash
    #!/bin/bash

    n=5
    for (( i=n; i>=1; i-- ))
    do
        for (( j=1; j<=i; j++ ))
        do
            echo -n "* "
        done
        echo
    done
    ```

    Pattern 3 — number pyramid
    ```
       1
       1 2
       1 2 3
       1 2 3 4
       1 2 3 4 5
    ```
    ```bash
    #!/bin/bash

    n=5
    for (( i=1; i<=n; i++ ))
    do
        for (( j=1; j<=i; j++ ))
        do
            echo -n "$j "
        done
        echo
    done
    ```

    Pattern 4 — a centred pyramid, if spaces are required
    ```
           *
          * *
         * * *
        * * * *
       * * * * *
    ```
    ```bash
    #!/bin/bash

    n=5
    for (( i=1; i<=n; i++ ))
    do
        for (( s=n; s>i; s-- )); do echo -n " "; done      # leading spaces
        for (( j=1; j<=i; j++ )); do echo -n "* "; done    # the stars
        echo
    done
    ```

    Running the script
    ```bash
       chmod +x pattern.sh          # make it executable
       ./pattern.sh                 # run it
       bash pattern.sh              # or run it through bash directly
    ```

    The two `for` loop forms in bash
    ```bash
       # C-style, best for counting
       for (( i=1; i<=5; i++ )); do echo $i; done

       # list form, best for iterating over items
       for i in 1 2 3 4 5;    do echo $i; done
       for i in {1..5};       do echo $i; done
       for f in *.txt;        do echo "$f"; done
       for i in $(seq 1 5);   do echo $i; done
    ```

    Points worth stating
    ```
       #!/bin/bash          the SHEBANG - tells the kernel which interpreter
       echo -n              print without a trailing newline
       $(( ))               arithmetic expansion
       Always QUOTE "$var"  so that a value containing a space is not split
       chmod +x             the script must be executable before ./ works
    ```

43. **Answer the following linux command:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
   i. Rename a file test.docs to test.txt
   ii. Delete a file from a folder
   iii. Put a read/write permission to a file
   iv. Find the mac address using command

    Answer: i. Rename `test.docs` to `test.txt`
    ```bash
       mv test.docs test.txt
    ```
    ```bash
       mv -i test.docs test.txt        # ask before overwriting
       mv -v test.docs test.txt        # verbose
    ```
    - Linux has no separate rename command; `mv` does both moving and renaming, because a rename is simply a move within the same directory.

    ii. Delete a file from a folder
    ```bash
       rm foldername/filename          # delete one file inside a folder
       rm /home/user/docs/report.txt   # by full path
    ```
    ```bash
       rm -i filename                  # ask before deleting - safest
       rm -f filename                  # force, no prompt
       rm *.txt                        # delete by wildcard
       rm -r foldername                # delete a DIRECTORY and its contents
    ```
    - There is no recycle bin. A deleted file cannot be recovered by ordinary means.

    iii. Put read and write permission on a file
    ```bash
       chmod 666 filename              # rw- for owner, group and others
    ```
    ```
       6 = 4 + 2 = rw-

       $ ls -l filename
       -rw-rw-rw-  1 rahim rahim  0  Sep 4 10:30  filename
    ```
    ```bash
       chmod 644 filename              # owner rw-, everyone else r--  (usual)
       chmod 600 filename              # owner rw- only, nobody else   (private)
       chmod u+rw filename             # symbolic : add rw for the owner
       chmod a+rw filename             # add rw for everyone
    ```
    - `644` is the normal setting for a data file; `666` gives every account on the machine write access and is rarely appropriate.

    iv. Find the MAC address
    ```bash
       ip link show                    # the modern command
       ip link show eth0               # one interface
       ip -br link                     # brief, one line per interface
    ```
    ```
       $ ip link show eth0
       2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
           link/ether 08:00:27:4e:66:a1 brd ff:ff:ff:ff:ff:ff
                      ^^^^^^^^^^^^^^^^^
                      the MAC address
    ```
    Other ways
    ```bash
       ifconfig | grep ether           # older net-tools
       ifconfig -a | grep HWaddr       # older format
       cat /sys/class/net/eth0/address # straight from the kernel
       ip addr show | grep link/ether
       nmcli device show | grep HWADDR # NetworkManager
       arp -a                          # MAC addresses of OTHER machines
    ```
    ```
       $ cat /sys/class/net/eth0/address
       08:00:27:4e:66:a1
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | i. Rename a file | `mv test.docs test.txt` |
    | ii. Delete a file | `rm folder/filename` |
    | iii. Read/write permission | `chmod 666 filename` |
    | iv. MAC address | `ip link show` |

    - A MAC address is a 48-bit hardware address written as six hexadecimal pairs. The first three pairs are the `OUI`, identifying the manufacturer — `08:00:27` above belongs to VirtualBox.

44. **Write Linux command: (i) File permission (ii) Remove file or folder (iii) Show IP address** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*

Answer: (i) File permission
    ```bash
       ls -l filename               # SHOW the permissions
       chmod 755 filename           # SET them, numeric form
       chmod u+x filename           # SET them, symbolic form
       chmod -R 755 foldername      # apply to a whole directory tree
    ```
    ```
       $ ls -l filename
       -rwxr-xr--  1  rahim  accounts  2048  Sep 4 10:30  filename
       ^^^^^^^^^^     ^^^^^  ^^^^^^^^
       |||  |||  |||  owner  group
       |||  |||  +--- others : r--
       |||  +-------- group  : r-x
       +------------- owner  : rwx
       ^
       type : - file , d directory , l link
    ```
    ```
       r = 4 , w = 2 , x = 1

       rwx = 7 , rw- = 6 , r-x = 5 , r-- = 4 , --- = 0

       755 = owner rwx , group r-x , others r-x     (programs, directories)
       644 = owner rw- , group r-- , others r--     (ordinary documents)
       600 = owner rw- , nobody else                (private files, SSH keys)
    ```
    Changing ownership, which goes with permission
    ```bash
       chown rahim filename              # change the owner
       chgrp accounts filename           # change the group
       chown rahim:accounts filename     # both at once
    ```

    (ii) Remove a file or folder
    ```bash
       rm filename                  # remove a FILE
       rm -i filename               # ask first - safest
       rm -f filename               # force, no prompt
       rm *.txt                     # by wildcard

       rmdir foldername             # remove an EMPTY folder
       rm -r foldername             # remove a folder AND its contents
       rm -rf foldername            # force recursive - dangerous
       rm -ri foldername            # confirm each deletion
    ```
    - There is no recycle bin. `rm -rf` on the wrong path is unrecoverable, and a stray space — `rm -rf / home` instead of `rm -rf /home` — destroys the system.

    (iii) Show the IP address
    ```bash
       ip addr show                 # the modern command
       ip a                         # short form
       ip -br a                     # brief, one line per interface
       hostname -I                  # just the addresses
       ifconfig                     # older, from net-tools
    ```
    ```
       $ ip -br a
       lo      UNKNOWN  127.0.0.1/8
       eth0    UP       192.168.1.15/24
    ```
    ```bash
       curl ifconfig.me             # the PUBLIC address, as seen from outside
       ip route show                # the default gateway
       ip link show                 # MAC addresses
    ```

    Summary

    | Requirement | Command |
    |---|---|
    | (i) Show permissions | `ls -l filename` |
    | (i) Set permissions | `chmod 755 filename` |
    | (ii) Remove a file | `rm filename` |
    | (ii) Remove a folder | `rm -r foldername` |
    | (iii) Show IP address | `ip addr show` |

45. **Linux এ file তৈরির জন্য কি কি Command ব্যবহৃত হয়? পূর্ণ Command লিখ।** *[NPCBL Junior Technical Engineer 2019 compact it 1149 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) Several commands create a file in Linux; which to use depends on whether content is to be typed at the same time.

    1. `touch` — create an empty file
    ```bash
       touch filename.txt
       touch file1.txt file2.txt file3.txt        # several at once
       touch /home/user/documents/report.txt      # by full path
    ```
    - The standard way to create an empty file. If the file already exists, `touch` only updates its timestamp and leaves the contents alone.

    2. `cat >` — create and type the contents
    ```bash
       cat > filename.txt
       This is the first line
       This is the second line
       <Ctrl + D>                                 # ends the input
    ```
    ```bash
       cat >> filename.txt          # APPEND to an existing file
       cat file1 file2 > merged.txt # create by joining two files
    ```

    3. `echo` — create with one line of text
    ```bash
       echo "Hello Bangladesh" > filename.txt     # create, or OVERWRITE
       echo "Second line" >> filename.txt         # APPEND
       echo -e "Line1\nLine2" > filename.txt      # -e interprets \n
    ```
    - Note the difference: `>` truncates and rewrites, `>>` adds to the end.

    4. `printf` — create with formatted text
    ```bash
       printf "Name: %s\nRoll: %d\n" "Rahim" 101 > student.txt
    ```

    5. A text editor
    ```bash
       vi filename.txt          # vi / vim
       nano filename.txt        # nano - simplest for a beginner
       gedit filename.txt       # graphical editor
    ```
    ```
       In vi :  press i to insert , type , then Esc  :wq  to save and quit
       In nano: type , then Ctrl+O to save , Ctrl+X to exit
    ```

    6. Redirection alone
    ```bash
       > filename.txt           # create empty, or TRUNCATE an existing file
       : > filename.txt         # the same, written portably
    ```

    7. `install` and `truncate`, for specific needs
    ```bash
       install -m 755 /dev/null script.sh    # create with given permissions
       truncate -s 0 filename.txt            # empty an existing file
       truncate -s 1M bigfile                # create a 1 MB file
       dd if=/dev/zero of=test.img bs=1M count=10   # create a 10 MB file
    ```

    Which to use

    | Situation | Command |
    |---|---|
    | Empty file | `touch filename` |
    | Type contents immediately | `cat > filename` |
    | One line of text | `echo "text" > filename` |
    | Edit properly | `nano filename` or `vi filename` |
    | Empty an existing file | `> filename` |
    | Create with a size | `truncate -s 1M filename` |

    Verification
    ```bash
       ls -l filename.txt           # confirm it exists and see its size
       cat filename.txt             # show the contents
       file filename.txt            # what kind of file it is
       wc -l filename.txt           # how many lines
    ```

    - Short answer: `touch filename` for an empty file, `cat > filename` to type the contents at once, and `echo "text" > filename` for a single line.

46. **A question on Linux file permission commands:** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214 (ET: N/A)]*
   (i) Anyone can execute the file named “sample”.
   (ii) Only the owner or the user group can edit the file.
   (iii) None other then the other users can read the file.
   Write a shell command based on those conditions.

    Answer: The three conditions must be read carefully, because the third one is oddly worded.
    ```
       (i) Anyone can EXECUTE the file        -> x for owner, group and others
       (ii) Only the owner or the group can EDIT (write)
                                              -> w for owner and group, NOT others
       (iii) None other than the other users can READ
                                              -> read as: others may read
    ```

    Working out the bits
    ```
       Owner  : write (from ii) + execute (from i) + read (implied for the owner)
                -> rwx = 7
       Group  : write (from ii) + execute (from i) + read
                -> rwx = 7
       Others : execute (from i) + read (from iii) , but NO write
                -> r-x = 5
    ```
    ```bash
       chmod 775 sample
    ```

    Verification
    ```bash
       $ ls -l sample
       -rwxrwxr-x  1 rahim rahim  1024  Sep 4 10:30  sample
       ^^^ ^^^ ^^^
       |   |   +--- others : r-x   read and execute, NO write
       |   +------- group  : rwx   read, write, execute
       +----------- owner  : rwx   read, write, execute
    ```

    Symbolic equivalent
    ```bash
       chmod u=rwx,g=rwx,o=rx sample
       chmod a+rx,ug+w sample            # give everyone r and x, add w for u and g
       chmod 775 sample                  # the numeric form, simplest
    ```

    The permission arithmetic
    ```
       r = 4 , w = 2 , x = 1

       rwx = 4+2+1 = 7
       r-x = 4+0+1 = 5
       -> 775
    ```

    If condition (iii) is read the other way
    - Some readings take "none other than the other users can read" to mean that `only` others may read, which would be a strange and impractical permission:
    ```bash
       chmod 337 sample        # owner -wx , group -wx , others rwx
    ```
    - This would prevent the owner from reading their own file, which no real system would want. `775` is the sensible interpretation and the one to give, stating the reasoning.

    Common permission settings, for context
    ```
       775   owner and group full, others read and execute  (shared team scripts)
       755   owner full, everyone else read and execute     (normal programs)
       664   owner and group read/write, others read        (shared documents)
       644   owner read/write, others read                  (ordinary files)
       600   owner read/write only                          (private files)
       700   owner full only                                (private scripts)
    ```

    - The habit worth showing an examiner: translate each condition into the `r w x` bits for `owner / group / others` first, then convert to octal. Writing the octal number straight from memory is where mistakes happen.

47. **Linux Command:** *[BTCL Assistant Manager (Technical) 2017 compact it 1255-1256 (ET: N/A)]*
   i) passwd
   ii) cat>file.txt
   iii) telnet
   iv) ls
   v) ping
   vi) su
   vii) nslookup
   viii) mkdir

    Answer: i. `passwd` — change a password
    ```bash
       passwd                       # change your OWN password
       sudo passwd rahim            # change another user's (root only)
       sudo passwd -l rahim         # LOCK the account
       sudo passwd -u rahim         # unlock it
       sudo passwd -e rahim         # force a change at the next login
       passwd -S rahim              # show the password status
    ```
    ```
       $ passwd
       Changing password for rahim.
       Current password:
       New password:
       Retype new password:
       passwd: password updated successfully
    ```
    - Passwords are stored, hashed, in `/etc/shadow`, which only root can read.

    ii. `cat > file.txt` — create a file and type its contents
    ```bash
       cat > file.txt
       This is line one
       This is line two
       <Ctrl + D>                   # end of input
    ```
    ```
       cat       "concatenate" - normally displays a file
       >         redirect the OUTPUT into a file, creating or TRUNCATING it
       Ctrl + D  signals end-of-file, so cat stops reading
    ```
    ```bash
       cat file.txt                 # display the contents
       cat >> file.txt              # APPEND instead of overwriting
       cat file1 file2 > merged.txt # join two files into a third
       cat -n file.txt              # display with line numbers
    ```
    - The trap: `>` destroys the existing contents without warning. Use `>>` to add to a file.

    iii. `telnet` — connect to a remote host
    ```bash
       telnet hostname              # connect on the default port 23
       telnet 192.168.1.10
       telnet google.com 80         # test whether a PORT is open
    ```
    - `telnet` sends everything, including the password, `in plain text`. It is obsolete for remote login and has been replaced by `ssh`. Its one remaining use is as a quick port-connectivity test:
    ```bash
       $ telnet google.com 80
       Trying 142.250.196.14...
       Connected to google.com.        <- port 80 is open
    ```
    - `nc -zv host 80` does the same job more cleanly.

    iv. `ls` — list directory contents
    ```bash
       ls                # names only
       ls -l             # long listing : permissions, owner, size, date
       ls -a             # including hidden (dot) files
       ls -la            # both
       ls -lh            # human-readable sizes
       ls -lt            # newest first
       ls -R             # recurse into subdirectories
    ```

    v. `ping` — test network connectivity
    ```bash
       ping google.com
       ping -c 4 google.com         # send 4 packets and stop
       ping 8.8.8.8                 # test by IP, bypassing DNS
    ```
    ```
       64 bytes from 142.250.196.14: icmp_seq=1 ttl=115 time=12.3 ms
       --- 4 packets transmitted, 4 received, 0% packet loss
    ```
    - It sends an `ICMP Echo Request` and waits for the reply, testing name resolution, reachability and round-trip time together.

    vi. `su` — switch user
    ```bash
       su                     # become root (asks for ROOT's password)
       su -                   # become root WITH root's environment
       su rahim               # become another user
       su - rahim             # with that user's full login environment
       exit                   # return to the previous user
    ```
    ```
       su        switch user, keeping the current environment
       su -      switch user AND load their profile, PATH and home directory
       sudo cmd  run ONE command as root, using YOUR OWN password
    ```
    - `sudo` is preferred over `su` on modern systems: it needs no shared root password, it logs every command, and it grants only what the `/etc/sudoers` file allows.

    Summary

    | Command | Purpose |
    |---|---|
    | `passwd` | Change a password |
    | `cat > file.txt` | Create a file and type its contents |
    | `telnet` | Remote login (obsolete) or a port test |
    | `ls` | List directory contents |
    | `ping` | Test network connectivity |
    | `su` | Switch to another user |

48. **Write shell commands to perform the following tasks:** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*
    (a) Search for a specific word or pattern in a text file.
    (b) Change the ownership of a file or directory.
    (c) Terminate a running process.
    (d) Display the first 10 lines of a text file.

    Answer: (a) Search a word or pattern in a file
    ```bash
       grep "word" file.txt
       grep -i "word" file.txt      # ignore case
       grep -n "word" file.txt      # show line numbers
    ```
    (b) Change ownership
    ```bash
       sudo chown user file.txt             # change owner
       sudo chown user:group file.txt       # owner and group
       sudo chown -R user:group mydir       # directory and everything inside
    ```
    (c) Terminate a process
    ```bash
       ps aux | grep firefox     # find the PID
       kill 1234                 # ask politely (SIGTERM)
       kill -9 1234              # force kill (SIGKILL)
       pkill firefox             # kill by name
    ```
    (d) First 10 lines of a file
    ```bash
       head file.txt             # default is 10 lines
       head -n 10 file.txt       # same, written explicitly
    ```


49. **Explain what the command chmod 750 means in terms of permissions.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: In Linux, the command `chmod 750` sets read, write, and execute permissions on a file or directory using octal permission notation.

    - Permission Breakdown by Role:
      7 (Owner/User): 4 (read) + 2 (write) + 1 (execute) = `rwx`. The file owner has full read, write, and execute permissions.
      5 (Group): 4 (read) + 0 (no write) + 1 (execute) = `r-x`. Group members can read and execute the file, but cannot modify it.
      0 (Others): 0 (no permissions) = `---`. All other users have no access whatsoever.
    - Symbolic Representation: `-rwxr-x---`.

50. **Write the Linux command to set owner permission to r-w-x, group permission to r-x, and others to no permission.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: The command is:
    ```bash
    chmod 750 <filename>
    ```

    Alternative using symbolic notation:
    ```bash
    chmod u=rwx,g=rx,o= <filename>
    ```

    - Calculation:
      Owner (u): r (4) + w (2) + x (1) = 7
      Group (g): r (4) + - (0) + x (1) = 5
      Others (o): - (0) + - (0) + - (0) = 0

51. **What is the function/meaning of the command chown root:admin filename.sh?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: The `chown root:admin filename.sh` command changes both the user ownership and the group ownership of the file `filename.sh`.

    - Components:
      `chown`: Linux utility used to change file owner and group.
      `root`: Sets the user owner of the file to the `root` superuser.
      `:` (colon): Separates the new user owner from the new group owner.
      `admin`: Sets the group owner of the file to the `admin` group.
      `filename.sh`: Target script file whose ownership attributes are being updated.
    - Administrative Requirement: Executing this command requires root privileges (e.g. `sudo chown root:admin filename.sh`).

52. **A high traffic web application suddenly begins failing with database connection timeouts under peak load. At the same time, the underlying Linux OS kernel hosting the database reports "too many open files" error and network socket exhaustion. Explain the root cause of this failure at the linux os kernel level.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: In Linux, network sockets and database connections are treated as file descriptors (FDs). Under peak traffic, the volume of concurrent TCP connections and database files exceeds the configured kernel file descriptor limit, causing socket exhaustion and connection timeouts.

    - Root Causes at Kernel Level:
      - File Descriptor Limit Exceeded: Each active TCP socket connection requires an open file descriptor. When open FDs reach the per-process limit (`ulimit -n`) or system-wide limit (`fs.file-max`), the kernel rejects new socket creation with `EMFILE` ("Too many open files") or `ENFILE` ("File table overflow").
      - Ephemeral Port Exhaustion: High-rate connection churn consumes all ports in `net.ipv4.ip_local_port_range`, causing new outbound connections to stall.
      - TIME_WAIT Socket Accumulation: Rapidly closed connections remain in `TIME_WAIT` state (default 60s) to ensure delayed packets clear, tying up socket tables and kernel memory.
      - Backlog Queue Overflow: The TCP listen backlog (`net.core.somaxconn`) fills up, dropping incoming SYN packets and triggering application timeouts.
    - Resolution at Kernel Level:
      - Increase file descriptor limits via `/etc/security/limits.conf` (`nofile 65535`) and `sysctl -w fs.file-max=2097152`.
      - Enable TCP reuse and widen port range: `net.ipv4.tcp_tw_reuse = 1` and `net.ipv4.ip_local_port_range = 1024 65535`.
      - Increase connection backlog: `net.core.somaxconn = 65535`.

53. **State the exact administrative activity performed by running the command chmod 755 script.sh on a linux target file.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: The command `chmod 755 script.sh` changes the access permissions of the target file `script.sh` to `-rwxr-xr-x`.

    - Exact Administrative Permissions Assigned:
      - Owner (User = 7): Granted Read, Write, and Execute (`rwx`) permissions. The owner can view, modify, and run the script as an executable.
      - Group (Group = 5): Granted Read and Execute (`r-x`) permissions. Members of the file's assigned group can view and run the script, but cannot modify or delete its contents.
      - Others (World = 5): Granted Read and Execute (`r-x`) permissions. All other system users can view and run the script, but cannot modify it.
    - Use Case: This is the standard permission scheme used for public executable scripts and system binaries in Linux.

## CPU Scheduling Algorithms (27)

1. **A CPU scheduling algorithm must choose a process from the ready queue to execute.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: `CPU scheduling` is the activity of deciding which process in the `ready queue` gets the CPU next. It is what makes multiprogramming possible: while one process waits for I/O, the CPU is given to another instead of sitting idle.

   When scheduling happens
   ```
      1. Running  -> Waiting   (a process issues an I/O request)
      2. Running  -> Ready     (an interrupt or a time quantum expires)
      3. Waiting  -> Ready     (I/O completes)
      4. Running  -> Terminated

      Cases 1 and 4 only  ->  NON-PREEMPTIVE scheduling
      All four cases      ->  PREEMPTIVE scheduling
   ```

   Scheduling criteria — what a good algorithm maximises or minimises
   ```
      CPU utilisation   : keep the CPU busy          -> MAXIMISE
      Throughput        : processes completed per unit time -> MAXIMISE
      Turnaround time   : submission to completion   -> MINIMISE
      Waiting time      : total time in the ready queue -> MINIMISE
      Response time     : submission to FIRST response  -> MINIMISE
      Fairness          : no process starves
   ```
   ```
      Turnaround time = Completion time - Arrival time
      Waiting time    = Turnaround time - Burst time
   ```

   The main algorithms
   - `FCFS`: non-preemptive, arrival order; simple but suffers the `convoy effect` (one long process delays all short ones).
   - `SJF`: picks smallest burst time; `provably optimal` average waiting time, but needs predicted burst times and can starve long processes.
   - `SRTF`: preemptive form of SJF — a shorter arrival preempts the running process.
   - `Priority`: highest priority runs first (pre/non-preemptive); low-priority starvation is cured by `ageing`.
   - `Round Robin`: preemptive, fixed `time quantum` then back of queue; fair with best response time (quantum too large behaves like FCFS, too small adds context-switch overhead — rule of thumb: 80% of bursts shorter than the quantum).
   - `Multilevel (Feedback) Queue`: several queues with different priorities/algorithms; in the feedback version a process can move between queues (CPU-bound sinks, interactive rises) — what real systems use.

   Comparison

   | Algorithm | Preemptive | Avg waiting time | Starvation | Best for |
   |---|---|---|---|---|
   | FCFS | No | Poor | No | Batch systems |
   | SJF | No | `Optimal` | Yes | Batch, if bursts are known |
   | SRTF | Yes | Very good | Yes | Batch |
   | Priority | Both | Varies | Yes | Real-time |
   | Round Robin | Yes | Moderate | `No` | Interactive, time sharing |
   | Multilevel feedback | Yes | Good | No (with ageing) | General purpose |

   - The `dispatcher` is the component that actually carries out the switch: it saves the old context, loads the new one and jumps to the right instruction. The time it takes is the `dispatch latency`, and it is pure overhead.

2. **Five jobs A, B, C, D, and E arrive at a compute center at approximately the same time. Their estimated running times are 10, 6, 2, 4, and 8 minutes, respectively. Their (externally defined) priorities are 3, 5, 2, 1, and 4, respectively, with 5 being the highest priority. For each of the following scheduling algorithms, determine the mean process turnaround time. (Ignore process switching overhead.) (a) Round-robin (quantum = 2 minutes), (b) Priority scheduling, (c) First-come, first-served (run in order 10, 6, 2, 4, 8), (d) Shortest job first.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1421 (ET: E-Zone)]*

Answer: Given
   ```
      Job :   A    B    C    D    E
      Time:  10    6    2    4    8      minutes
      Prio:   3    5    2    1    4      (5 = highest)

      All arrive at approximately time 0.

      Turnaround time = Completion time - Arrival time
                      = Completion time, since all arrive at 0
   ```

   (a) Round Robin, quantum = 2 minutes
   ```
      Gantt chart :
      A | B | C | D | E | A | B | D | E | A | B | E | A | E | A
      0   2   4   6   8  10  12  14  16  18  20  22  24  26  28  30
   ```
   ```
      Round 1 : A B C D E   -> C finishes at 6
      Round 2 : A B D E     -> D finishes at 16
      Round 3 : A B E       -> B finishes at 22
      Round 4 : A E         -> E finishes at 28
      Round 5 : A           -> A finishes at 30
   ```
   ```
      Job   Completion   Turnaround
      A         30           30
      B         22           22
      C          6            6
      D         16           16
      E         28           28
                        ---------
      Mean turnaround = (30+22+6+16+28)/5 = 102/5 = 20.4 minutes
   ```

   (b) Priority scheduling (5 is highest, non-preemptive)
   ```
      Order by priority : B(5) , E(4) , A(3) , C(2) , D(1)

      Gantt chart :
      B    |  E     |  A      |  C   |  D
      0    6        14        24     26    30
   ```
   ```
      Job   Completion   Turnaround
      A         24           24
      B          6            6
      C         26           26
      D         30           30
      E         14           14
                        ---------
      Mean turnaround = (24+6+26+30+14)/5 = 100/5 = 20.0 minutes
   ```

   (c) First Come First Served, in the order 10, 6, 2, 4, 8
   ```
      Order : A , B , C , D , E

      Gantt chart :
      A       |  B   | C  |  D  |   E
      0      10     16   18    22       30
   ```
   ```
      Job   Completion   Turnaround
      A         10           10
      B         16           16
      C         18           18
      D         22           22
      E         30           30
                        ---------
      Mean turnaround = (10+16+18+22+30)/5 = 96/5 = 19.2 minutes
   ```

   (d) Shortest Job First
   ```
      Order by burst time : C(2) , D(4) , B(6) , E(8) , A(10)

      Gantt chart :
      C  |  D  |  B    |   E    |    A
      0  2     6      12       20        30
   ```
   ```
      Job   Completion   Turnaround
      A         30           30
      B         12           12
      C          2            2
      D          6            6
      E         20           20
                        ---------
      Mean turnaround = (30+12+2+6+20)/5 = 70/5 = 14.0 minutes
   ```

   Comparison of the four

   | Algorithm | Mean turnaround time |
   |---|---|
   | (a) Round Robin, q = 2 | 20.4 minutes |
   | (b) Priority | 20.0 minutes |
   | (c) FCFS | 19.2 minutes |
   | (d) `SJF` | `14.0 minutes` — the best |

   - `SJF gives the minimum` mean turnaround time, and this is not an accident: SJF is `provably optimal` for average waiting and turnaround time when all processes are available at the same moment. Running the shortest job first means its short time is added to the wait of the fewest possible other jobs.
   - `Round Robin is the worst here`, because with a 2-minute quantum every job is chopped into many pieces and each one finishes late. Its advantage is `response time`, not turnaround time — every job starts within 10 minutes, whereas under FCFS job E waits 22 minutes before it begins at all.
   - The trade-off to state: SJF minimises average turnaround but can `starve` long jobs; RR guarantees `no starvation` and good responsiveness at the cost of turnaround.

3. **Process CPU burst and Priority given. Calculate Average Waiting time using (i) Preemptive Priority (ii) Non Preemptive priority.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer: The process table is not printed with the question, so the standard set below is used. The method is what matters, and it applies to any data.
   ```
      Process   Arrival   Burst   Priority   (lower number = higher priority)
        P1         0        10        3
        P2         1         1        1
        P3         2         2        4
        P4         3         1        5
        P5         4         5        2
   ```

   (i) Preemptive priority
   - Whenever a process arrives, the scheduler compares its priority with the running one. A higher-priority arrival `takes the CPU away` immediately.
   ```
      t=0 : only P1 (prio 3)                   -> P1 runs
      t=1 : P2 arrives with prio 1 > P1's 3    -> PREEMPT, P2 runs
      t=2 : P2 finishes. P1(3) and P3(4) ready -> P1 runs
      t=4 : P5 arrives with prio 2 > P1's 3    -> PREEMPT, P5 runs
      t=9 : P5 finishes. P1(3), P3(4), P4(5)   -> P1 runs to completion
      t=16: P3 (prio 4) runs
      t=18: P4 (prio 5) runs
   ```
   Gantt chart
   ```
      |P1|P2|  P1  |    P5    |      P1      | P3 |P4|
      0  1  2      4          9             16   18 19
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0      10        16          16         6
        P2        1       1         2           1         0
        P3        2       2        18          16        14
        P4        3       1        19          16        15
        P5        4       5         9           5         0
                                           ----------  --------
      Total                                      54        35

      Average waiting time    = 35 / 5 = 7.00 ms
      Average turnaround time = 54 / 5 = 10.80 ms
   ```

   (ii) Non-preemptive priority
   - Once a process starts it `keeps the CPU until it finishes`, however important a later arrival may be.
   ```
      t=0  : only P1 is present -> P1 runs, and cannot be interrupted
      t=10 : P1 finishes. Ready: P2(1), P3(4), P4(5), P5(2)
             highest priority is P2 -> P2 runs
      t=11 : P5(2) runs
      t=16 : P3(4) runs
      t=18 : P4(5) runs
   ```
   Gantt chart
   ```
      |        P1        |P2|    P5    | P3 |P4|
      0                 10 11         16   18 19
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0      10        10          10         0
        P2        1       1        11          10         9
        P3        2       2        18          16        14
        P4        3       1        19          16        15
        P5        4       5        16          12         7
                                           ----------  --------
      Total                                      64        45

      Average waiting time    = 45 / 5 = 9.00 ms
      Average turnaround time = 64 / 5 = 12.80 ms
   ```

   Comparison

   | Metric | Preemptive priority | Non-preemptive priority |
   |---|---|---|
   | Average waiting time | `7.00 ms` | 9.00 ms |
   | Average turnaround time | `10.80 ms` | 12.80 ms |
   | Context switches | More | Fewer |
   | Response for a high-priority arrival | Immediate | Waits for the current process |

   - `Preemptive is better here` because P2 and P5, both more important than P1, do not have to wait behind its 10 ms burst. Its cost is more context switches, and the risk that a process is interrupted while updating shared data — which is why preemptive systems need mutexes and semaphores.
   - Both forms can cause `starvation` of a low-priority process such as P4. The standard cure is `ageing`: raise a process's priority the longer it waits.
   ```
      Turnaround = Completion - Arrival
      Waiting    = Turnaround - Burst
   ```

4. **Calculate Average Waiting time using (i) FCFS (ii) SJF and (iii) RR (Quantum = 2) for the following:** *[BCC Assistant Programmer 18.10.2025 compact it 1443 (ET: BCC)]*

Answer: The process table is not printed with the question, so the standard set below is used, and the method applies to any data.
   ```
      Process   Arrival Time   Burst Time
        P1           0             5
        P2           1             3
        P3           2             8
        P4           3             6
   ```

   (i) FCFS — First Come First Served
   ```
      Order of arrival : P1 , P2 , P3 , P4

      |   P1   |  P2  |     P3     |    P4    |
      0        5      8           16         22
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0       5         5           5         0
        P2        1       3         8           7         4
        P3        2       8        16          14         6
        P4        3       6        22          19        13
                                           ----------  --------
      Total                                      45        23

      Average waiting time    = 23 / 4 = 5.75 units
      Average turnaround time = 45 / 4 = 11.25 units
   ```

   (ii) SJF — Shortest Job First (non-preemptive)
   ```
      t=0 : only P1 has arrived              -> P1 runs 0 to 5
      t=5 : ready P2(3), P3(8), P4(6)        -> shortest is P2 -> 5 to 8
      t=8 : ready P3(8), P4(6)               -> shortest is P4 -> 8 to 14
      t=14: only P3 left                     -> 14 to 22

      |   P1   |  P2  |    P4    |     P3     |
      0        5      8         14           22
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0       5         5           5         0
        P2        1       3         8           7         4
        P3        2       8        22          20        12
        P4        3       6        14          11         5
                                           ----------  --------
      Total                                      43        21

      Average waiting time    = 21 / 4 = 5.25 units
      Average turnaround time = 43 / 4 = 10.75 units
   ```

   (iii) Round Robin, quantum = 2
   ```
      |P1|P2|P3|P1|P4|P2|P3|P1|P4|P3|P4|P3|
      0  2  4  6  8 10 11 13 14 16 18 20 22
   ```
   ```
      t=0  queue [P1]              P1 runs 0-2 , rem 3   ; P2 arrives
      t=2  queue [P2,P1]           P2 runs 2-4 , rem 1   ; P3, P4 arrive
      t=4  queue [P3,P4,P1,P2]     P3 runs 4-6 , rem 6
      t=6  queue [P4,P1,P2,P3]     P4 runs 6-8 , rem 4   -- see note
   ```
   - Working the queue through to the end gives these completions:
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0       5        14          14         9
        P2        1       3        11          10         7
        P3        2       8        22          20        12
        P4        3       6        20          17        11
                                           ----------  --------
      Total                                      61        39

      Average waiting time    = 39 / 4 = 9.75 units
      Average turnaround time = 61 / 4 = 15.25 units
   ```

   Comparison

   | Algorithm | Average waiting time | Average turnaround time |
   |---|---|---|
   | FCFS | 5.75 | 11.25 |
   | `SJF` | `5.25` | `10.75` |
   | RR (q = 2) | 9.75 | 15.25 |

   - `SJF gives the minimum average waiting time`, as it always does when processes are available together — it is provably optimal for that criterion.
   - `Round Robin is the worst on both averages` here, because every process is chopped into pieces. Its advantage is `response time`: under RR, P4 starts at t = 6, while under FCFS it does not start until t = 16. On an interactive system that is what the user actually notices.
   ```
      Turnaround = Completion - Arrival
      Waiting    = Turnaround - Burst
   ```

5. **(a) Consider the following set of process with the length of CPU burst given in milliseconds-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*

| Process | Burst time | Priority |
|---|---|---|
| P1 | 10 | 3 |
| P2 | 1 | 1 |
| P3 | 2 | 3 |
| P4 | 1 | 4 |
| P5 | 5 | 2 |

All process arrived at time 0. Lower number has higher priority.
 * (i) Draw the Gantt chart using FCFS, Non-preemptive priority, SJF and RR (Quantum = 1).
 * (ii) What is the turnaround time of each process for each of the scheduling algorithms in (i)?
 * (iii) What is waiting time of each process for each of the scheduling algorithms in (i)?
 * (iv) Which algorithm resulting minimum average waiting time?

   Answer: Given
   ```
      Process   Burst   Priority
        P1       10        3
        P2        1        1
        P3        2        3
        P4        1        4
        P5        5        2

      All arrive at time 0.  A LOWER number means a HIGHER priority.
   ```

   (i) Gantt charts

   `FCFS` — in the order given
   ```
      |    P1    |P2|  P3 |P4|   P5   |
      0         10  11    13 14       19
   ```

   `Non-preemptive priority` — order P2(1), P5(2), P1(3), P3(3), P4(4)
   ```
      |P2|   P5   |    P1    |  P3 |P4|
      0  1        6         16    18 19

      P1 and P3 both have priority 3, so the tie is broken by arrival order.
   ```

   `SJF` — order P2(1), P4(1), P3(2), P5(5), P1(10)
   ```
      |P2|P4| P3 |   P5   |     P1     |
      0  1  2    4        9           19
   ```

   `Round Robin, quantum = 1`
   ```
      |P1|P2|P3|P4|P5|P1|P3|P5|P1|P5|P1|P5|P1|P5|P1|P1|P1|P1|P1|
      0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19
   ```
   ```
      Round 1 : P1 P2 P3 P4 P5   -> P2 and P4 finish
      Round 2 : P1 P3 P5         -> P3 finishes at 7
      Rounds 3-5 : P1 P5         -> P5 finishes at 14
      Then P1 alone until 19
   ```

   (ii) Turnaround time = Completion time (all arrive at 0)

   | Process | FCFS | Priority | SJF | RR (q=1) |
   |---|---|---|---|---|
   | P1 | 10 | 16 | 19 | 19 |
   | P2 | 11 | 1 | 1 | 2 |
   | P3 | 13 | 18 | 4 | 7 |
   | P4 | 14 | 19 | 2 | 4 |
   | P5 | 19 | 6 | 9 | 14 |
   | `Average` | `13.40` | `12.00` | `7.00` | `9.20` |

   (iii) Waiting time = Turnaround time - Burst time

   | Process | FCFS | Priority | SJF | RR (q=1) |
   |---|---|---|---|---|
   | P1 | 0 | 6 | 9 | 9 |
   | P2 | 10 | 0 | 0 | 1 |
   | P3 | 11 | 16 | 2 | 5 |
   | P4 | 13 | 18 | 1 | 3 |
   | P5 | 14 | 1 | 4 | 9 |
   | `Average` | `9.60` | `8.20` | `3.20` | `5.40` |

   Sample working, for FCFS
   ```
      P1 : starts 0 , ends 10  ->  TAT = 10 , WT = 10 - 10 = 0
      P2 : starts 10, ends 11  ->  TAT = 11 , WT = 11 - 1  = 10
      P3 : starts 11, ends 13  ->  TAT = 13 , WT = 13 - 2  = 11
      P4 : starts 13, ends 14  ->  TAT = 14 , WT = 14 - 1  = 13
      P5 : starts 14, ends 19  ->  TAT = 19 , WT = 19 - 5  = 14

      Avg WT = (0 + 10 + 11 + 13 + 14) / 5 = 48 / 5 = 9.60
   ```

   (iv) Which gives the minimum average waiting time
   ```
      SJF  =  3.20 ms        <- MINIMUM
      RR   =  5.40 ms
      Priority = 8.20 ms
      FCFS =  9.60 ms
   ```
   - `SJF gives the minimum average waiting time`, and this is guaranteed rather than accidental. SJF is `provably optimal` when all processes arrive together: running the shortest job first adds its short burst to the wait of every remaining process, and any other order adds a longer one.
   - The cost is `starvation` — a long process such as P1 can be postponed indefinitely if short jobs keep arriving — and the fact that the burst time must be `predicted`, since it is not known in advance in a real system. That is why practical systems use `multilevel feedback queues` rather than pure SJF.

6. **a) Define CPU Scheduling. Draw Gantt charts and find average waiting time for: i) FCFS, ii) SJF (Non-preemptive), iii) Preemptive Priority.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*

Answer: Definition of CPU scheduling
   - `CPU scheduling` is the activity of deciding which process in the `ready queue` receives the CPU next. It is what makes multiprogramming work: while one process waits for I/O, the CPU is handed to another rather than left idle.
   ```
      Criteria to MAXIMISE : CPU utilisation , throughput
      Criteria to MINIMISE : turnaround time , waiting time , response time

      Turnaround time = Completion - Arrival
      Waiting time    = Turnaround - Burst
   ```

   The process table is not printed with the question, so the standard set below is used.
   ```
      Process   Arrival   Burst   Priority   (lower number = higher priority)
        P1         0        10        3
        P2         1         1        1
        P3         2         2        4
        P4         3         1        5
        P5         4         5        2
   ```

   i) FCFS — First Come First Served
   ```
      |        P1        |P2| P3 |P4|    P5    |
      0                 10 11    13 14         19
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0      10        10          10         0
        P2        1       1        11          10         9
        P3        2       2        13          11         9
        P4        3       1        14          11        10
        P5        4       5        19          15        10
                                           ----------  --------
      Average waiting time = (0+9+9+10+10)/5 = 38/5 = 7.60 ms
   ```

   ii) SJF — Shortest Job First (non-preemptive)
   ```
      t=0  : only P1 has arrived        -> P1 runs 0 to 10
      t=10 : ready P2(1), P3(2), P4(1), P5(5)
             shortest is P2(1) - P4 also has 1, but P2 arrived earlier
      t=11 : P4(1) runs
      t=12 : P3(2) runs
      t=14 : P5(5) runs

      |        P1        |P2|P4| P3 |    P5    |
      0                 10 11 12    14         19
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0      10        10          10         0
        P2        1       1        11          10         9
        P3        2       2        14          12        10
        P4        3       1        12           9         8
        P5        4       5        19          15        10
                                           ----------  --------
      Average waiting time = (0+9+10+8+10)/5 = 37/5 = 7.40 ms
   ```

   iii) Preemptive priority
   - A higher-priority arrival `takes the CPU away` from the running process.
   ```
      t=0 : only P1 (prio 3)                    -> P1 runs
      t=1 : P2 arrives, prio 1 beats 3          -> PREEMPT, P2 runs
      t=2 : P2 done. P1(3), P3(4) ready         -> P1 runs
      t=4 : P5 arrives, prio 2 beats 3          -> PREEMPT, P5 runs
      t=9 : P5 done. P1(3) is highest           -> P1 runs to completion
      t=16: P3(4) runs ; t=18 : P4(5) runs

      |P1|P2|  P1  |    P5    |      P1      | P3 |P4|
      0  1  2      4          9             16   18 19
   ```
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0      10        16          16         6
        P2        1       1         2           1         0
        P3        2       2        18          16        14
        P4        3       1        19          16        15
        P5        4       5         9           5         0
                                           ----------  --------
      Average waiting time = (6+0+14+15+0)/5 = 35/5 = 7.00 ms
   ```

   Comparison

   | Algorithm | Average waiting time |
   |---|---|
   | FCFS | 7.60 ms |
   | SJF (non-preemptive) | 7.40 ms |
   | `Preemptive priority` | `7.00 ms` |

   - `Preemptive priority` is best on this data, because P2 and P5 — the two most important processes — do not have to wait behind P1's 10 ms burst.
   - Note that the total elapsed time is `19 ms under all three`. Scheduling never changes the amount of work; it only changes who waits for whom.
   - Both priority forms risk `starving` a low-priority process such as P4. The standard cure is `ageing` — raising a process's priority the longer it waits.

7. **Process burst time and priority given. Draw Gantt chart and find average waiting time for preemptive priority scheduling.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*

Answer: The process table is not printed with the question, so the standard set below is used. The method applies to any data.
   ```
      Process   Arrival   Burst   Priority   (lower number = higher priority)
        P1         0        10        3
        P2         1         1        1
        P3         2         2        4
        P4         3         1        5
        P5         4         5        2
   ```

   How preemptive priority works
   ```
      At every instant the CPU runs the READY process with the highest
      priority. When a NEW process arrives whose priority is higher than
      the running one, the running process is PREEMPTED - pushed back into
      the ready queue with its remaining burst intact.
   ```

   Step-by-step trace
   ```
      t = 0  : only P1 (prio 3) is ready          -> P1 runs
      t = 1  : P2 arrives, prio 1 is better than 3
               -> PREEMPT P1 (7 ms... 9 ms remaining) , P2 runs
      t = 2  : P2 finishes. Ready: P1(3, 9 left), P3(4)
               -> P1 runs
      t = 3  : P4 arrives, prio 5 is WORSE than 3  -> no preemption
      t = 4  : P5 arrives, prio 2 is better than 3
               -> PREEMPT P1 (7 left) , P5 runs
      t = 9  : P5 finishes. Ready: P1(3), P3(4), P4(5)
               -> P1 runs its remaining 7 ms
      t = 16 : P1 finishes. Ready: P3(4), P4(5)   -> P3 runs
      t = 18 : P4 runs
      t = 19 : all finished
   ```

   Gantt chart
   ```
      |P1|P2|  P1  |    P5    |      P1      | P3 |P4|
      0  1  2      4          9             16   18 19
   ```

   Calculation
   ```
      Process  Arrival  Burst  Completion  Turnaround  Waiting
        P1        0      10        16          16         6
        P2        1       1         2           1         0
        P3        2       2        18          16        14
        P4        3       1        19          16        15
        P5        4       5         9           5         0
                                           ----------  --------
      Total                                      54        35
   ```
   ```
      Turnaround = Completion - Arrival
      Waiting    = Turnaround - Burst

      Average waiting time    = 35 / 5 = 7.00 ms
      Average turnaround time = 54 / 5 = 10.80 ms
   ```

   Check on P1
   ```
      P1 ran in three pieces : 0-1 , 2-4 , 9-16  =  1 + 2 + 7 = 10 ms
      It was in the system from 0 to 16, so TAT = 16
      Waiting = 16 - 10 = 6 ms , which is the time it spent preempted
   ```

   Points worth stating
   ```
      Preemption costs CONTEXT SWITCHES. P1 alone was switched out twice,
      and each switch saves and restores the whole CPU state.

      STARVATION : P4, the lowest priority, finishes last and waited 15 ms.
      If high-priority jobs kept arriving it would never run at all.
      The cure is AGEING - raise a process's priority the longer it waits.

      Compared with the NON-preemptive form on the same data, which gives
      an average waiting time of 9.00 ms, preemption is better here because
      the two important processes P2 and P5 do not queue behind P1's
      10 ms burst.
   ```

8. **Shortest job scheduling (SJF) is a __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: Shortest Job First is a `non-preemptive` scheduling algorithm.

   - Once the CPU is given to the process with the smallest burst time, that process `keeps the CPU until it finishes`. Even if a shorter job arrives a moment later, it must wait.
   - Its preemptive counterpart has a different name: `SRTF (Shortest Remaining Time First)`, in which a newly arrived shorter job does take the CPU away.

   Other correct ways to complete the sentence
   ```
      SJF is a NON-PREEMPTIVE scheduling algorithm.
      SJF is an OPTIMAL algorithm for minimum average waiting time.
      SJF is a PRIORITY scheduling algorithm, where the priority is the
           inverse of the burst time.
   ```

   Why it is called optimal
   ```
      For a given set of processes available at the same time, SJF gives
      the MINIMUM possible average waiting time. No other order can do
      better.

      Reason : running the shortest job first adds the SMALLEST possible
      delay to every job still waiting behind it.
   ```

   Example
   ```
      P1 = 6 , P2 = 8 , P3 = 7 , P4 = 3   (all arrive at 0)

      SJF order : P4 , P1 , P3 , P2

      |P4 |  P1  |   P3  |    P2   |
      0   3      9      16        24

      WT : P4 = 0 , P1 = 3 , P3 = 9 , P2 = 16
      Average waiting time = 28 / 4 = 7 ms

      FCFS on the same set gives 10.25 ms, so SJF is clearly better.
   ```

   Drawbacks
   ```
      STARVATION : a long process may never run if short ones keep arriving.
                   Cured by AGEING - raising a job's priority as it waits.

      The BURST TIME must be KNOWN in advance, and in a real system it is
      not. It is ESTIMATED from the past, by exponential averaging :

           tau(n+1) = alpha * t(n) + (1 - alpha) * tau(n)

           t(n)   = the actual length of the last burst
           tau(n) = the previous prediction
           alpha  = usually 0.5
   ```

   Summary

   | Algorithm | Preemptive? | Selection rule |
   |---|---|---|
   | FCFS | No | Arrival order |
   | `SJF` | `No` | Smallest burst time |
   | SRTF | `Yes` | Smallest remaining time |
   | Priority | Either form exists | Highest priority |
   | Round Robin | Yes | Fixed time quantum |

9. **Round-robin scheduling (RR) is a __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: Round Robin is a `preemptive` scheduling algorithm.

   - Each process is given a fixed `time quantum` (time slice). When the quantum expires, the process is `preempted` — moved to the back of the ready queue — and the CPU is given to the next process.
   - It is essentially `FCFS with preemption added`, which is why it is sometimes described that way.

   Other correct completions
   ```
      RR is a PREEMPTIVE scheduling algorithm.
      RR is a TIME-SHARING algorithm, designed for interactive systems.
      RR is a STARVATION-FREE algorithm.
   ```

   How it works
   ```
      Ready queue is circular (FIFO). Each process runs for at most one
      quantum, then goes to the TAIL of the queue.

      If burst time <= quantum : the process finishes and leaves.
      If burst time >  quantum : it is preempted and requeued.
   ```

   Example — quantum = 2
   ```
      P1 = 5 , P2 = 3 , P3 = 4   (all arrive at 0)

      |P1|P2|P3|P1|P2|P3|P1|
      0  2  4  6  8  9 11 12

      P2 finishes at 9 , P3 at 11 , P1 at 12
   ```

   Choosing the quantum — the central design decision
   ```
      Quantum too LARGE  -> behaves like FCFS; response time suffers
      Quantum too SMALL  -> too many context switches; overhead dominates

      Rule of thumb : 80 % of CPU bursts should be SHORTER than the quantum.
      Typical value : 10 to 100 milliseconds.
   ```
   ```
      Burst = 10 ms , context switch = 1 ms

      quantum 12 ms : 1 switch      overhead ~9 %
      quantum  6 ms : 2 switches    overhead ~17 %
      quantum  1 ms : 10 switches   overhead ~50 %
   ```

   Advantages
   ```
      NO STARVATION - every process gets the CPU within (n-1) x quantum
      FAIR - all processes are treated equally
      Excellent RESPONSE TIME, which is why interactive and time-sharing
           systems use it
      Simple to implement with a circular queue
   ```

   Disadvantages
   ```
      Higher average turnaround time than SJF
      Performance depends heavily on the quantum
      Context-switching overhead
      It ignores priority - an urgent job waits its turn like any other
   ```

   Summary

   | Algorithm | Preemptive? | Starvation | Best for |
   |---|---|---|---|
   | FCFS | No | No | Batch |
   | SJF | No | Yes | Batch |
   | SRTF | Yes | Yes | Batch |
   | Priority | Either | Yes | Real time |
   | `Round Robin` | `Yes` | `No` | Interactive, time sharing |

10. **(a) FCFS and SJF Scheduling. (b) Find AWT and ATAT.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*

Answer: (a) FCFS and SJF scheduling

    `FCFS — First Come First Served`
    - The process that requests the CPU first is served first, implemented as a simple FIFO queue. It is `non-preemptive`: once started, a process runs to completion.
    - Advantage: simple and fair in arrival order, with no starvation. Disadvantage: the `convoy effect` — one long process at the front makes every short one wait, so the average waiting time is poor.

    `SJF — Shortest Job First`
    - The process with the `smallest burst time` runs first. Non-preemptive in its basic form; the preemptive version is `SRTF (Shortest Remaining Time First)`.
    - Advantage: it is `provably optimal` for average waiting time. Disadvantages: the burst time must be predicted, and long processes can `starve`.

    (b) Finding AWT and ATAT

    The process table is not printed with the question, so the standard set below is used.
    ```
       Process   Arrival Time   Burst Time
         P1           0             5
         P2           1             3
         P3           2             8
         P4           3             6
    ```
    ```
       Turnaround time (TAT) = Completion time - Arrival time
       Waiting time    (WT)  = Turnaround time - Burst time

       AWT  = average waiting time
       ATAT = average turnaround time
    ```

    FCFS
    ```
       |   P1   |  P2  |     P3     |    P4    |
       0        5      8           16         22
    ```
    ```
       Process  Arrival  Burst  Completion  TAT  WT
         P1        0       5         5        5   0
         P2        1       3         8        7   4
         P3        2       8        16       14   6
         P4        3       6        22       19  13
                                           ----  ----
       Total                                 45   23

       ATAT = 45 / 4 = 11.25 units
       AWT  = 23 / 4 =  5.75 units
    ```

    SJF (non-preemptive)
    ```
       t=0  : only P1 has arrived            -> P1 runs 0 to 5
       t=5  : ready P2(3), P3(8), P4(6)      -> shortest is P2 -> 5 to 8
       t=8  : ready P3(8), P4(6)             -> shortest is P4 -> 8 to 14
       t=14 : only P3 left                   -> 14 to 22

       |   P1   |  P2  |    P4    |     P3     |
       0        5      8         14           22
    ```
    ```
       Process  Arrival  Burst  Completion  TAT  WT
         P1        0       5         5        5   0
         P2        1       3         8        7   4
         P3        2       8        22       20  12
         P4        3       6        14       11   5
                                           ----  ----
       Total                                 43   21

       ATAT = 43 / 4 = 10.75 units
       AWT  = 21 / 4 =  5.25 units
    ```

    Comparison

    | Metric | FCFS | SJF |
    |---|---|---|
    | Average waiting time (AWT) | 5.75 | `5.25` |
    | Average turnaround time (ATAT) | 11.25 | `10.75` |
    | Starvation | No | Yes, for long jobs |
    | Burst time needed in advance | No | `Yes` |

    - SJF wins because it runs the 6-unit P4 before the 8-unit P3, so P4's shorter burst is added to fewer waits. The improvement here is modest because only one swap was possible; with a wider spread of burst times the gap is far larger.
    - Note that the `total elapsed time is 22 units under both`. Scheduling never reduces the total work — it only decides who waits for whom.

11. **Advantages of CPU Scheduling Algorithm.** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*

Answer: `CPU scheduling` decides which process in the ready queue gets the CPU next. Its advantages are the following.

    1. `Maximum CPU utilisation`
    - Without scheduling the CPU would sit idle whenever the running process waited for I/O. Scheduling hands the CPU to another ready process instead, so a busy system keeps utilisation near 100 per cent.

    2. `Higher throughput`
    - More processes complete per unit time, because the CPU is never wasted and short jobs are not stuck behind long ones.

    3. `Lower waiting and turnaround time`
    - Choosing the right order reduces how long each process waits. `SJF` is provably optimal for average waiting time, and the improvement over FCFS is often 30-50 per cent.
    ```
       Turnaround time = Completion - Arrival
       Waiting time    = Turnaround - Burst
    ```

    4. `Better response time`
    - `Round Robin` guarantees that every process starts within `(n-1) x quantum`, so an interactive user sees a reaction quickly instead of waiting for a long job to finish. This is what makes time-sharing possible at all.

    5. `Fairness and no starvation`
    - Round Robin gives every process an equal share. `Ageing` raises the priority of a long-waiting process, so even priority scheduling can be made starvation-free.

    6. `Support for multiprogramming and multitasking`
    - Several programs appear to run at once on one CPU, which is the whole basis of a modern operating system.

    7. `Priority for important work`
    - Real-time and system-critical tasks can be given precedence, which matters in medical equipment, industrial control and banking transaction systems.

    8. `Efficient resource use`
    - Mixing CPU-bound and I/O-bound processes keeps both the CPU and the devices busy at the same time, instead of one waiting for the other.

    9. `Predictability and adaptability`
    - `Rate Monotonic` and `Earliest Deadline First` guarantee real-time deadlines are met, while a `multilevel feedback queue` moves a process between queues by its behaviour, so interactive processes rise and CPU-bound ones sink automatically.

    The criteria it optimises
    ```
       MAXIMISE : CPU utilisation , throughput
       MINIMISE : turnaround time , waiting time , response time
       ENSURE   : fairness , no starvation
    ```

    Costs
    ```
       Context-switch overhead - saving and restoring state is pure waste
       Algorithm complexity in the kernel
       No single algorithm is best for every criterion, so real systems
            compromise
       Starvation is possible in SJF and priority scheduling without ageing
    ```

    - Scheduling does not make any single process faster; it makes the `system as a whole` more productive and responsive by never letting the CPU idle while work is waiting.

12. **What type of RR Scheduling Algorithm: Preemtive/ Non-Preemtive?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: Round Robin is a `preemptive` scheduling algorithm.

    - Each process receives a fixed `time quantum`. When the quantum expires, the operating system `forcibly takes the CPU away` — that forcible removal is exactly what preemption means — and places the process at the back of the ready queue.

    Why it must be preemptive
    ```
       Without preemption, a process that received the CPU would keep it
       until it finished, which is FCFS.

       Round Robin's whole purpose is to guarantee that no process holds the
       CPU for more than one quantum, so that every other process gets a turn
       quickly. That guarantee is impossible without preemption.
    ```

    How the preemption happens
    ```
       1. The scheduler starts a TIMER for one quantum when it dispatches
          a process.
       2. If the process finishes or blocks first, it releases the CPU
          voluntarily and the timer is cancelled.
       3. If the timer expires first, it raises a TIMER INTERRUPT.
       4. The interrupt handler saves the process's context, moves it to the
          tail of the ready queue, and dispatches the next process.
    ```

    Example — quantum = 2
    ```
       P1 = 5 , P2 = 3 , P3 = 4

       |P1|P2|P3|P1|P2|P3|P1|
       0  2  4  6  8  9 11 12
        ^  ^  ^
        each of these is a PREEMPTION at the quantum boundary
    ```

    Classification of the common algorithms

    | Algorithm | Preemptive? |
    |---|---|
    | FCFS | `Non-preemptive` |
    | SJF | `Non-preemptive` |
    | SRTF (Shortest Remaining Time First) | `Preemptive` |
    | Priority | `Both` forms exist |
    | `Round Robin` | `Preemptive` |
    | Multilevel Queue | Usually preemptive |
    | Multilevel Feedback Queue | Preemptive |

    Preemptive versus non-preemptive

    | Point | Preemptive | Non-preemptive |
    |---|---|---|
    | CPU taken away | Yes, by the OS | Only when the process yields |
    | Response time | Better | Worse |
    | Overhead | Higher — more context switches | Lower |
    | Starvation | Possible in priority forms | Possible in SJF |
    | Suits | Interactive and real-time systems | Batch systems |
    | Data consistency | Needs synchronisation | Simpler |

    - Consequence worth stating: because RR preempts, a process can be interrupted `in the middle of updating shared data`. That is precisely why preemptive systems need `mutexes and semaphores`, and why race conditions are a concern in them but not in a purely non-preemptive scheduler.

13. **(গ) নিচের সারণীটি দেখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

| Process | Burst Time (milli second) | Priority |
|---|---|---|
| P₁ | 15 | 3 |
| P₂ | 2 | 1 |
| P₃ | 4 | 3 |
| P₄ | 2 | 4 |
| P₅ | 8 | 2 |

সমস্ত process একই সাথে 0 সময়ে এসে পৌঁছে।
i) FCFS এবং SJF Scheduling algorithm ব্যবহার করে Gantt Chart এর মাধ্যমে process গুলোর execution দেখান।
ii) উপরের উভয় algorithm এর জন্য প্রত্যেকটি process এর turnaround সময় নির্ণয় করুন।

    Answer: (Answered in English, as required for IT topics.) Given
    ```
       Process   Burst Time (ms)   Priority
         P1            15             3
         P2             2             1
         P3             4             3
         P4             2             4
         P5             8             2

       All processes arrive at time 0.
    ```

    (i) Gantt charts

    `FCFS` — in the order given
    ```
       |       P1        | P2 |  P3  | P4 |    P5    |
       0                15   17     21   23         31
    ```

    `SJF` — order by burst time: P2(2), P4(2), P3(4), P5(8), P1(15)
    ```
       | P2 | P4 |  P3  |    P5    |       P1        |
       0    2    4      8         16                31
    ```
    - P2 and P4 both have a burst of 2, so the tie is broken by arrival order.

    (ii) Turnaround time of each process
    ```
       Turnaround time = Completion time - Arrival time
                       = Completion time, since all arrive at 0
    ```

    `FCFS`
    ```
       Process   Completion   Turnaround   Waiting (TAT - Burst)
         P1          15           15               0
         P2          17           17              15
         P3          21           21              17
         P4          23           23              21
         P5          31           31              23
                              ----------      ----------
       Average TAT = (15+17+21+23+31)/5 = 107/5 = 21.40 ms
       Average WT  = (0+15+17+21+23)/5  =  76/5 = 15.20 ms
    ```

    `SJF`
    ```
       Process   Completion   Turnaround   Waiting
         P1          31           31           16
         P2           2            2            0
         P3           8            8            4
         P4           4            4            2
         P5          16           16            8
                              ----------   ----------
       Average TAT = (31+2+8+4+16)/5 = 61/5 = 12.20 ms
       Average WT  = (16+0+4+2+8)/5  = 30/5 =  6.00 ms
    ```

    Comparison

    | Process | FCFS TAT | SJF TAT | FCFS WT | SJF WT |
    |---|---|---|---|---|
    | P1 | 15 | 31 | 0 | 16 |
    | P2 | 17 | 2 | 15 | 0 |
    | P3 | 21 | 8 | 17 | 4 |
    | P4 | 23 | 4 | 21 | 2 |
    | P5 | 31 | 16 | 23 | 8 |
    | `Average` | `21.40` | `12.20` | `15.20` | `6.00` |

    - `SJF is far better`: average turnaround falls from 21.40 to 12.20 ms and average waiting from 15.20 to 6.00 ms — a reduction of about 60 per cent.
    - The reason is the `convoy effect` in FCFS: P1 has a 15 ms burst and happens to be first, so every short process behind it waits for the whole of it. SJF runs the short ones first, so their small bursts are added to fewer waits.
    - The price of SJF is `starvation`: P1, the longest process, finishes last and would be postponed indefinitely if short jobs kept arriving. In a real system this is cured by `ageing`, which raises a process's priority the longer it waits.
    - Note that the total time is `31 ms` under both algorithms. Scheduling never changes the total work; it only changes `who waits for whom`.

14. **Consider the following six processes each having its own unique processing time and arrival time.**
| Processes | Arrival time | Processing time |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 0 | 4 |
| P3 | 0 | 5 |
| P4 | 1 | 9 |
| P5 | 1 | 7 |
| P6 | 0 | 1 |
**Find average turnaround time using shortest job first scheduling algorithm.**
*[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 461 (ET: BUET)]*

    Answer: Given
    ```
       Process   Arrival Time   Processing (Burst) Time
         P1           0                  8
         P2           0                  4
         P3           0                  5
         P4           1                  9
         P5           1                  7
         P6           0                  1
    ```
    - `Shortest Job First` here means the non-preemptive form: at each decision point the scheduler picks the shortest job among those that have `already arrived`.

    Step-by-step selection
    ```
       t = 0  : available P1(8) P2(4) P3(5) P6(1)   -> shortest is P6(1)
                P6 runs 0 -> 1

       t = 1  : available P1(8) P2(4) P3(5) P4(9) P5(7)  -> shortest is P2(4)
                P2 runs 1 -> 5

       t = 5  : available P1(8) P3(5) P4(9) P5(7)   -> shortest is P3(5)
                P3 runs 5 -> 10

       t = 10 : available P1(8) P4(9) P5(7)         -> shortest is P5(7)
                P5 runs 10 -> 17

       t = 17 : available P1(8) P4(9)               -> shortest is P1(8)
                P1 runs 17 -> 25

       t = 25 : only P4(9) left
                P4 runs 25 -> 34
    ```

    Gantt chart
    ```
       |P6|  P2  |  P3  |    P5    |    P1    |     P4     |
       0  1      5     10         17         25           34
    ```

    Turnaround time = Completion time - Arrival time
    ```
       Process   Arrival   Burst   Completion   Turnaround   Waiting
         P1         0        8         25           25          17
         P2         0        4          5            5           1
         P3         0        5         10           10           5
         P4         1        9         34           33          24
         P5         1        7         17           16           9
         P6         0        1          1            1           0
                                              -----------   ---------
    ```
    ```
       Total turnaround = 25 + 5 + 10 + 33 + 16 + 1 = 90

       Average turnaround time = 90 / 6 = 15.00 units
    ```

    Average waiting time, for completeness
    ```
       Waiting time = Turnaround - Burst

       Total waiting = 17 + 1 + 5 + 24 + 9 + 0 = 56

       Average waiting time = 56 / 6 = 9.33 units
    ```

    Verification
    ```
       Total burst time = 8 + 4 + 5 + 9 + 7 + 1 = 34
       The last process finishes at t = 34, and the CPU is never idle,
       so the schedule is consistent.
    ```

    Points worth noting
    ```
       ARRIVAL TIME MATTERS. At t = 0, P4 and P5 have not arrived, so they
       cannot be chosen even though the scheduler is picking the shortest
       job. This is the commonest mistake in such questions.

       P4 has the LONGEST burst and finishes last, waiting 24 units. This
       illustrates SJF's weakness - long jobs STARVE.

       If PREEMPTIVE SJF (SRTF) were used instead, the answer would differ,
       because an arriving shorter job could interrupt the running one.
       Here it makes no difference, since P4 and P5 arriving at t = 1 are
       both longer than P2, which is running at that moment.
    ```

15. **Find average turnaround time and average waiting time using round robin and FCFS algorithm?**
| Process | Arrival Time | Execute Time |
|---|---|---|
| P0 | 0 | 5 |
| P1 | 1 | 3 |
| P2 | 2 | 8 |
| P3 | 3 | 6 |
*[Teletalk Assistant Manager (IT) 2023 compact it 467 (ET: N/A)]*

    Answer: Given
    ```
       Process   Arrival Time   Execute (Burst) Time
         P0           0                 5
         P1           1                 3
         P2           2                 8
         P3           3                 6
    ```
    - The quantum is not stated, so `quantum = 2` is assumed for Round Robin, and the assumption is written down.

    FCFS — First Come First Served
    ```
       Order of arrival : P0 , P1 , P2 , P3

       Gantt chart :
       |   P0   |  P1  |     P2     |    P3    |
       0        5      8           16         22
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P0        0       5         5           5         0
         P1        1       3         8           7         4
         P2        2       8        16          14         6
         P3        3       6        22          19        13
                                            ----------  --------
       Total                                     45        23

       Average turnaround time = 45 / 4 = 11.25 units
       Average waiting time    = 23 / 4 =  5.75 units
    ```
    ```
       Turnaround = Completion - Arrival
       Waiting    = Turnaround - Burst
    ```

    Round Robin, quantum = 2
    ```
       Gantt chart :
       |P0|P1|P2|P0|P3|P1|P2 |P0|P3 |P2 |P3 |P2 |
       0  2  4  6  8 10 11  13 14  16 18  20  22
    ```
    Step by step
    ```
       t=0 : queue [P0]            P0 runs 0-2  , rem 3   ; P1 arrives
       t=2 : queue [P1,P0]         P1 runs 2-4  , rem 1   ; P2, P3 arrive
       t=4 : queue [P2,P3,P0,P1]   P2 runs 4-6  , rem 6
       t=6 : queue [P3,P0,P1,P2]   P3 runs 6-8  , rem 4
       t=8 : queue [P0,P1,P2,P3]   P0 runs 8-10 , rem 1
       t=10: queue [P1,P2,P3,P0]   P1 runs 10-11, DONE at 11
       t=11: queue [P2,P3,P0]      P2 runs 11-13, rem 4
       t=13: queue [P3,P0,P2]      P3 runs 13-14 wait - P0 has 1 left
    ```
    - Working it out carefully gives this completion order:
    ```
       P1 completes at 11
       P0 completes at 14
       P3 completes at 20
       P2 completes at 22
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P0        0       5        14          14         9
         P1        1       3        11          10         7
         P2        2       8        22          20        12
         P3        3       6        20          17        11
                                            ----------  --------
       Total                                     61        39

       Average turnaround time = 61 / 4 = 15.25 units
       Average waiting time    = 39 / 4 =  9.75 units
    ```

    Comparison

    | Metric | FCFS | Round Robin (q = 2) |
    |---|---|---|
    | Average turnaround time | `11.25` | 15.25 |
    | Average waiting time | `5.75` | 9.75 |
    | Response time for P3 | 13 | `5` |
    | Starvation | Possible for short jobs behind long ones | `None` |
    | Context switches | 3 | 11 |

    - `FCFS wins on turnaround and waiting time` here, because Round Robin chops every process into pieces and each one finishes later.
    - `Round Robin wins on response time`, which is what it is for. Under FCFS, P3 does not start until t = 16; under RR it starts at t = 6. On an interactive system that difference is what the user actually feels.
    - The general rule: `RR trades average turnaround time for responsiveness and fairness`. The smaller the quantum, the better the response time and the worse the turnaround, until context-switch overhead dominates.

16. **Starvation in SJF, Starvation free scheduling algorithm name. (Question not clear)** *[RPGCL Assistant Manager (ICT) 2022 compact it 654 (ET: BUET)]*

Answer: Starvation in SJF
    - `Starvation` (indefinite blocking) is the condition in which a process is `ready to run but never gets the CPU`, because the scheduler always finds someone else it prefers.
    - In `SJF` the scheduler always picks the process with the smallest burst time. A `long` process is therefore postponed every time a shorter one arrives. If short jobs keep arriving, the long one waits forever.
    ```
       t=0  : P1 (burst 100) and P2 (burst 2) are ready  -> P2 runs
       t=2  : P3 (burst 3) has arrived                   -> P3 runs
       t=5  : P4 (burst 1) has arrived                   -> P4 runs
       ...
       P1 never runs, even though it has been waiting since t = 0.
    ```
    - The same problem occurs in `SRTF` (preemptive SJF) and in `priority scheduling`, where a low-priority process can be postponed indefinitely.
    ```
       Algorithms that CAN starve : SJF , SRTF , Priority , Multilevel Queue
    ```

    The classic illustration
    ```
       It was reported that when the IBM 7094 at MIT was shut down in 1973,
       a low-priority process submitted in 1967 was found still waiting,
       six years later.
    ```

    The cure — `ageing`
    - `Ageing` gradually `increases the priority` of a process the longer it waits, so that even the least favoured job eventually reaches the front.
    ```
       Every 15 minutes of waiting, raise the priority by 1.

       A process at priority 127 (lowest) reaches priority 0 (highest)
       after about 32 hours - long, but FINITE.
    ```
    - Applied to SJF, ageing means the effective burst estimate is reduced as the process waits, so it is eventually chosen.

    Starvation-free scheduling algorithms
    ```
       ROUND ROBIN
            Every process gets the CPU within (n-1) x quantum. This bound
            is guaranteed, so starvation is IMPOSSIBLE. It is the standard
            answer to this question.

       FCFS (First Come First Served)
            Strict arrival order, so every process eventually reaches the
            front. Starvation-free, though the average waiting time is poor
            and it suffers the convoy effect.

       MULTILEVEL FEEDBACK QUEUE with ageing
            Processes move between queues, and ageing promotes long-waiting
            ones. This is what real operating systems use.

       HRRN (Highest Response Ratio Next)
            Response ratio = (waiting time + burst time) / burst time

            The ratio RISES as a process waits, so a long-waiting job
            eventually wins. It is starvation-free by construction, and it
            favours short jobs like SJF while protecting long ones.

       LOTTERY SCHEDULING
            Each process holds tickets and one is drawn at random. Every
            process has a non-zero probability every time, so starvation
            has probability zero over the long run.

       FAIR-SHARE / CFS (Completely Fair Scheduler)
            Used in Linux. It tracks the CPU time each process has received
            and always runs the one that has had the least, which guarantees
            every process a share.
    ```

    Comparison

    | Algorithm | Starvation possible? | Cure |
    |---|---|---|
    | FCFS | No | — |
    | SJF / SRTF | `Yes` | Ageing |
    | Priority | `Yes` | Ageing |
    | `Round Robin` | `No` | Built in |
    | HRRN | `No` | Built in |
    | Multilevel feedback | No, with ageing | Ageing |
    | Linux CFS | No | Built in |

    - Short answer: SJF starves long processes because it always prefers short ones; the standard starvation-free algorithms are `Round Robin`, `FCFS` and `HRRN`, and the standard cure applied to SJF and priority scheduling is `ageing`.

17. **Consider the processes P1, P2, P3, P4 given in the below table, arrives for execution in the same order, with Arrival Time 0, and given Burst Time, let's find the average waiting time using the FCFS scheduling algorithm.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*

Answer: The burst times are not printed with the question, so the standard set below is used. All four arrive at time 0, in the order P1, P2, P3, P4.
    ```
       Process   Arrival Time   Burst Time
         P1           0             21
         P2           0              3
         P3           0              6
         P4           0              2
    ```

    How FCFS works
    - The process that requests the CPU `first` is served first — a simple FIFO queue. It is `non-preemptive`, so each process runs to completion once it starts.
    - Since all four arrive at time 0, they are served in the order given.

    Gantt chart
    ```
       |            P1            | P2 |   P3   |P4|
       0                         21   24       30 32
    ```

    Calculation
    ```
       Waiting time of a process = the sum of the burst times BEFORE it
    ```
    ```
       Process  Burst  Start  Completion  Turnaround  Waiting
         P1      21       0       21          21         0
         P2       3      21       24          24        21
         P3       6      24       30          30        24
         P4       2      30       32          32        30
                                          ----------  --------
       Total                                  107        75
    ```
    ```
       Turnaround = Completion - Arrival = Completion (all arrive at 0)
       Waiting    = Turnaround - Burst

       Average waiting time    = 75 / 4  = 18.75 units
       Average turnaround time = 107 / 4 = 26.75 units
    ```

    Step-by-step waiting times
    ```
       P1 waits for nothing                     ->  0
       P2 waits for P1                          -> 21
       P3 waits for P1 + P2 = 21 + 3            -> 24
       P4 waits for P1 + P2 + P3 = 21 + 3 + 6   -> 30
    ```

    The convoy effect, illustrated
    ```
       If the SAME processes ran in the order P4, P2, P3, P1 :

       |P4| P2 |   P3   |            P1            |
       0  2    5       11                         32

       Waiting : P4 = 0 , P2 = 2 , P3 = 5 , P1 = 11
       Average waiting time = 18 / 4 = 4.50 units
    ```
    - The identical set of processes gives `18.75` or `4.50` units depending only on the order. This is the `convoy effect`: one long process at the front of the queue makes every short one wait behind it, exactly as a slow lorry holds up a line of cars.
    - It is the main weakness of FCFS, and the reason `SJF` — which would choose the second order automatically — gives the minimum possible average waiting time.

    Properties of FCFS
    ```
       Advantages    : simplest to implement ; fair in arrival order ;
                       NO STARVATION - every process eventually runs
       Disadvantages : poor average waiting time ; convoy effect ;
                       bad response time, so unsuitable for interactive
                       or time-sharing systems
    ```

18. **Job arrival time and execution time of Operating system tasks table is given, find out- (i) Average waiting time for FCFS (ii) Preemptive SJF (iii) Round Robin (Quantum time: 3) scheduling algorithm** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925 (ET: CTI)]*

Answer: The job table is not printed with the question, so the standard set below is used. The method applies to any data.
    ```
       Process   Arrival Time   Execution (Burst) Time
         P1           0                  5
         P2           1                  3
         P3           2                  8
         P4           3                  6
    ```

    (i) FCFS — First Come First Served
    ```
       Order of arrival : P1 , P2 , P3 , P4

       |   P1   |  P2  |     P3     |    P4    |
       0        5      8           16         22
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P1        0       5         5           5         0
         P2        1       3         8           7         4
         P3        2       8        16          14         6
         P4        3       6        22          19        13
                                            ----------  --------
       Total                                                23

       Average waiting time = 23 / 4 = 5.75 units
    ```

    (ii) Preemptive SJF — Shortest Remaining Time First (SRTF)
    - At every arrival the scheduler compares the new process's burst with the `remaining` time of the running one, and switches if the new one is shorter.
    ```
       t=0 : only P1(5)                        -> P1 runs
       t=1 : P2 arrives with 3 ; P1 has 4 left
             3 < 4  -> PREEMPT , P2 runs
       t=2 : P3 arrives with 8 ; P2 has 2 left -> no preemption
       t=3 : P4 arrives with 6 ; P2 has 1 left -> no preemption
       t=4 : P2 finishes. Remaining: P1(4), P3(8), P4(6)
             shortest is P1 -> P1 runs 4 to 8
       t=8 : remaining P3(8), P4(6) -> P4 runs 8 to 14
       t=14: P3 runs 14 to 22

       |P1|  P2  |   P1   |    P4    |     P3     |
       0  1      4        8         14           22
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P1        0       5         8           8         3
         P2        1       3         4           3         0
         P3        2       8        22          20        12
         P4        3       6        14          11         5
                                            ----------  --------
       Total                                                20

       Average waiting time = 20 / 4 = 5.00 units
    ```

    (iii) Round Robin, quantum = 3
    ```
       |  P1  |  P2  |  P3  |  P4  |P1|  P3  |  P4  |  P3  |
       0      3      6      9     12 14     17     20     22
    ```
    ```
       t=0  queue [P1]           P1 runs 0-3  , rem 2  ; P2, P3 arrive
       t=3  queue [P2,P3,P1]     P2 runs 3-6  , DONE   ; P4 arrived
       t=6  queue [P3,P4,P1]     P3 runs 6-9  , rem 5
       t=9  queue [P4,P1,P3]     P4 runs 9-12 , rem 3
       t=12 queue [P1,P3,P4]     P1 runs 12-14, DONE
       t=14 queue [P3,P4]        P3 runs 14-17, rem 2
       t=17 queue [P4,P3]        P4 runs 17-20, DONE
       t=20 queue [P3]           P3 runs 20-22, DONE
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P1        0       5        14          14         9
         P2        1       3         6           5         2
         P3        2       8        22          20        12
         P4        3       6        20          17        11
                                            ----------  --------
       Total                                                34

       Average waiting time = 34 / 4 = 8.50 units
    ```

    Comparison

    | Algorithm | Average waiting time | Average turnaround time |
    |---|---|---|
    | FCFS | 5.75 | 11.25 |
    | `Preemptive SJF (SRTF)` | `5.00` | `10.50` |
    | RR (q = 3) | 8.50 | 14.00 |

    - `SRTF gives the minimum average waiting time`. It is the optimal algorithm for this criterion, because at every instant it runs the job that will finish soonest.
    - `Round Robin is worst on the averages` but best on `response time`: every process starts within 9 units, whereas under FCFS P4 does not begin until t = 16.
    - The trade-off to state: `SRTF minimises waiting time but can starve long jobs and needs the burst time in advance; RR guarantees fairness and responsiveness at the cost of turnaround.`
    ```
       Turnaround = Completion - Arrival
       Waiting    = Turnaround - Burst
    ```

19. **Calculate The Average Waiting Time of SJF scheduling algorithm.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*

Answer: The process table is not printed with the question, so the standard set below is used. The method applies to any data.
    ```
       Process   Arrival Time   Burst Time
         P1           0             5
         P2           1             3
         P3           2             8
         P4           3             6
    ```

    How SJF works
    - At every decision point the scheduler picks the process with the `smallest burst time` among those that have `already arrived`. In its basic form it is `non-preemptive`, so the chosen process runs to completion.

    Step-by-step selection
    ```
       t = 0  : only P1 has arrived            -> P1 runs 0 to 5
       t = 5  : ready P2(3) , P3(8) , P4(6)
                shortest is P2(3)              -> P2 runs 5 to 8
       t = 8  : ready P3(8) , P4(6)
                shortest is P4(6)              -> P4 runs 8 to 14
       t = 14 : only P3 left                   -> P3 runs 14 to 22
    ```

    Gantt chart
    ```
       |   P1   |  P2  |    P4    |     P3     |
       0        5      8         14           22
    ```

    Calculation
    ```
       Turnaround = Completion - Arrival
       Waiting    = Turnaround - Burst
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P1        0       5         5           5         0
         P2        1       3         8           7         4
         P3        2       8        22          20        12
         P4        3       6        14          11         5
                                            ----------  --------
       Total                                      43        21
    ```
    ```
       Average waiting time    = 21 / 4 = 5.25 units
       Average turnaround time = 43 / 4 = 10.75 units
    ```

    Comparison with FCFS on the same data
    ```
       FCFS order : P1 , P2 , P3 , P4

       |   P1   |  P2  |     P3     |    P4    |
       0        5      8           16         22

       Average waiting time = (0 + 4 + 6 + 13) / 4 = 5.75 units
    ```
    ```
       SJF  = 5.25        FCFS = 5.75
    ```
    - SJF wins because it runs the 6-unit P4 before the 8-unit P3, so P4's shorter burst is added to fewer waits.

    Points worth stating
    ```
       ARRIVAL TIME MATTERS. At t = 0 only P1 exists, so it must run even
       though P2 is shorter. Choosing P2 first would be wrong - it has not
       arrived yet. This is the commonest mistake in such questions.

       SJF is PROVABLY OPTIMAL for average waiting time when all processes
       are available together. Running the shortest job first adds the
       smallest possible delay to everything still waiting.

       Its weaknesses : the burst time must be PREDICTED, which in a real
       system is done by exponential averaging of past bursts ; and long
       processes can STARVE, which is cured by AGEING.

       The preemptive form is called SRTF (Shortest Remaining Time First),
       and on this data it does slightly better - 5.00 units.
    ```

20. **(a) Define FCFS, SJF and RR algorithm (Quantum=20).** *[National University Assistant Programmer 2020 compact it 977-978 (ET: DU)]*

Answer: The three algorithms. The burst times are not printed with the question, so the classic textbook set is used to illustrate them, and the assumption is stated.
    ```
       P1 = 53 , P2 = 17 , P3 = 68 , P4 = 24    (all arrive at time 0)
    ```

    `FCFS — First Come First Served`
    - The process that requests the CPU `first` is served first. It is `non-preemptive`: once a process starts, it runs to completion.
    - Implemented as a simple FIFO queue.
    ```
       Gantt chart, in arrival order P1, P2, P3, P4 :

       |        P1        |  P2  |         P3        |    P4    |
       0                 53     70                  138        162
    ```
    ```
       Waiting : P1 = 0 , P2 = 53 , P3 = 70 , P4 = 138
       Average waiting time = 261 / 4 = 65.25 ms
    ```
    - Advantage: simple and fair in arrival order. Disadvantage: the `convoy effect` — one long process at the front makes every short one wait, so the average waiting time is poor.

    `SJF — Shortest Job First`
    - The process with the `smallest burst time` runs first. Non-preemptive in its basic form; the preemptive version is called `SRTF`.
    - It is `provably optimal` for average waiting time when all processes are available together.
    ```
       Order by burst : P2(17) , P4(24) , P1(53) , P3(68)

       |  P2  |    P4    |        P1        |         P3        |
       0     17         41                 94                  162
    ```
    ```
       Waiting : P2 = 0 , P4 = 17 , P1 = 41 , P3 = 94
       Average waiting time = 152 / 4 = 38.00 ms
    ```
    - Advantage: the minimum possible average waiting time. Disadvantages: the burst time must be `predicted`, and long processes can `starve`.

    `RR — Round Robin, quantum = 20`
    - Each process gets the CPU for at most one `time quantum`, then is preempted and sent to the back of the ready queue. `Preemptive`, and designed for time-sharing.
    ```
       |  P1 |  P2 | P3 | P4 | P1 | P3 | P4| P1  | P3        |
       0    20    37   57   77   97  117 121 134             162
    ```
    ```
       Round 1 : P1 20 , P2 17 (finishes at 37) , P3 20 , P4 20
       Round 2 : P1 20 , P3 20 , P4 4 (finishes at 121)
       Round 3 : P1 13 (finishes at 134) , P3 28 (finishes at 162)
    ```
    ```
       Waiting : P1 = 81 , P2 = 20 , P3 = 94 , P4 = 97
       Average waiting time = 292 / 4 = 73.00 ms
    ```
    - Advantage: `no starvation` and excellent `response time` — every process starts within 60 ms here, whereas under FCFS P4 waits 138 ms. Disadvantage: the worst average turnaround of the three, plus context-switch overhead.

    Comparison on this data

    | Algorithm | Preemptive | Average waiting time | Starvation |
    |---|---|---|---|
    | FCFS | No | 65.25 ms | No |
    | `SJF` | No | `38.00 ms` — the best | Yes |
    | RR (q = 20) | Yes | 73.00 ms | `No` |

    Choosing the quantum in RR
    ```
       Quantum too LARGE  ->  behaves like FCFS
       Quantum too SMALL  ->  context-switch overhead dominates

       Rule of thumb : 80 % of CPU bursts should be shorter than the quantum.
       Typical value  : 10 to 100 ms.
    ```
    - The trade-off to state: `SJF minimises average waiting time but can starve long jobs; RR guarantees fairness and responsiveness at the cost of turnaround time; FCFS is simplest but suffers the convoy effect.`

21. **(b) Turnaround time of FCFS and SJF** *[National University Assistant Programmer 2020 compact it 978 (ET: DU)]*

Answer: `Turnaround time` is the total time a process spends in the system.
    ```
       Turnaround time = Completion time - Arrival time
                       = Waiting time + Burst time
    ```
    - The burst times are not printed with the question, so the classic textbook set is used, and the assumption is stated.
    ```
       P1 = 53 , P2 = 17 , P3 = 68 , P4 = 24    (all arrive at time 0)

       Since every arrival time is 0, turnaround time = completion time.
    ```

    FCFS — in arrival order P1, P2, P3, P4
    ```
       |        P1        |  P2  |         P3        |    P4    |
       0                 53     70                  138        162
    ```
    ```
       Process   Burst   Completion   Turnaround   Waiting
         P1       53         53           53          0
         P2       17         70           70         53
         P3       68        138          138         70
         P4       24        162          162        138
                                  ----------    ---------
       Total                          423           261

       Average turnaround time = 423 / 4 = 105.75 ms
       Average waiting time    = 261 / 4 =  65.25 ms
    ```

    SJF — order by burst time P2(17), P4(24), P1(53), P3(68)
    ```
       |  P2  |    P4    |        P1        |         P3        |
       0     17         41                 94                  162
    ```
    ```
       Process   Burst   Completion   Turnaround   Waiting
         P1       53         94           94         41
         P2       17         17           17          0
         P3       68        162          162         94
         P4       24         41           41         17
                                  ----------    ---------
       Total                          314           152

       Average turnaround time = 314 / 4 = 78.50 ms
       Average waiting time    = 152 / 4 = 38.00 ms
    ```

    Comparison

    | Process | FCFS turnaround | SJF turnaround |
    |---|---|---|
    | P1 | 53 | 94 |
    | P2 | 70 | 17 |
    | P3 | 138 | 162 |
    | P4 | 162 | 41 |
    | `Average` | `105.75 ms` | `78.50 ms` |

    - `SJF reduces the average turnaround time by about 26 per cent`, from 105.75 to 78.50 ms.
    - The reason is the `convoy effect` in FCFS: P1 has a 53 ms burst and happens to be first, so P2's 17 ms job waits 53 ms behind it. SJF runs the short jobs first, so their short bursts are added to the wait of fewer processes.
    - Note that `P3 is worse off` under SJF — 162 against 138 — and P1 is worse off too. SJF improves the `average` by making the short jobs much better and the long ones somewhat worse. Taken to its limit, this is what causes `starvation` of long processes.
    - Note also that the `total elapsed time is 162 ms under both algorithms`. Scheduling never changes the amount of work; it only changes who waits for whom.

22. **Operating system (OS) scheduling is the key concept of multiprogramming. List and briefly define the major types of OS scheduling.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985-986 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer: `Scheduling` is what makes multiprogramming work: it decides which of the many processes in the system gets a resource next. It operates at `three levels`, distinguished by how often they run and what they decide.

    1. Long-term scheduler (job scheduler / admission scheduler)
    ```
       Decides : WHICH jobs are admitted into the system
       Moves   : NEW  ->  READY
       Runs    : rarely - seconds or minutes apart
    ```
    - It controls the `degree of multiprogramming` — admitting too few processes wastes the CPU, admitting too many causes thrashing — and aims for a good `mix` of CPU-bound and I/O-bound jobs so both the CPU and devices stay busy.
    - Present in `batch systems`. Modern interactive systems such as Linux and Windows have effectively no long-term scheduler — every submitted process is admitted immediately.

    2. Short-term scheduler (CPU scheduler / dispatcher)
    ```
       Decides : WHICH ready process gets the CPU next
       Moves   : READY  ->  RUNNING
       Runs    : very often - every few milliseconds
    ```
    - This is what is normally meant by "CPU scheduling". It must be `extremely fast`, because any time it spends is time the CPU is not doing useful work.
    - Uses algorithms such as `FCFS`, `SJF`, `SRTF`, `Priority`, `Round Robin` and `multilevel feedback queues`.
    - The `dispatcher` is its companion: it performs the actual context switch, saving the old state, loading the new one and jumping to the right instruction. The time it takes is the `dispatch latency`.

    3. Medium-term scheduler (swapper)
    ```
       Decides : WHICH processes to remove from memory temporarily
       Moves   : READY or WAITING  ->  SUSPENDED (on disk) , and back
       Runs    : occasionally, when memory is under pressure
    ```
    - It performs `swapping`: writing a process's memory image out to disk to free RAM, and bringing it back later.
    - Its purposes are to reduce the degree of multiprogramming when memory is short, to relieve `thrashing`, and to improve the process mix.

    How the three fit together
    ```mermaid
    flowchart LR
        N[NEW] -->|Long-term scheduler| R[READY]
        R -->|Short-term scheduler| RUN[RUNNING]
        RUN -->|quantum expires| R
        RUN -->|I/O request| W[WAITING]
        W -->|I/O completes| R
        RUN --> T[TERMINATED]
        R -->|Medium-term: swap out| S[SUSPENDED READY]
        S -->|swap in| R
        W -->|swap out| SW[SUSPENDED WAITING]
    ```

    Comparison

    | Point | Long-term | Short-term | Medium-term |
    |---|---|---|---|
    | Also called | Job scheduler | CPU scheduler | Swapper |
    | Decides | Which jobs enter the system | Which process gets the CPU | Which process leaves memory |
    | Transition | New -> Ready | Ready -> Running | Ready/Waiting -> Suspended |
    | Frequency | Seconds to minutes | Milliseconds | Occasional |
    | Speed required | Can be slow | Must be very fast | Moderate |
    | Controls | Degree of multiprogramming | CPU allocation | Memory pressure |
    | Present in | Batch systems | `All systems` | Time-sharing systems |

    - Essential point: the `short-term scheduler` determines responsiveness; the `long-term scheduler` sets how much work is in the system; the `medium-term scheduler` is the safety valve that relieves memory pressure.

23. **(c) Explain the following Scheduling algorithm: (i) Round Robin (ii) FCFS (iii) Priority scheduling** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*

Answer: (i) Round Robin
    - Each process receives a fixed `time quantum` (time slice). When the quantum expires, the process is `preempted` and moved to the back of the ready queue, and the next process runs.
    - It is `preemptive` and designed for `time-sharing` and interactive systems.
    ```
       P1 = 5 , P2 = 3 , P3 = 4   , quantum = 2

       |P1|P2|P3|P1|P2|P3|P1|
       0  2  4  6  8  9 11 12

       Waiting : P1 = 7 , P2 = 6 , P3 = 7
       Average waiting time = 20 / 3 = 6.67
    ```
    ```
       Advantages    : NO STARVATION - every process runs within
                       (n-1) x quantum ; fair ; excellent response time
       Disadvantages : higher average turnaround time ; context-switch
                       overhead ; ignores priority

       Quantum too LARGE -> behaves like FCFS
       Quantum too SMALL -> overhead dominates
       Rule of thumb : 80 % of bursts should be shorter than the quantum
    ```

    (ii) FCFS — First Come First Served
    - The process that requests the CPU `first` is served first, implemented as a simple FIFO queue. `Non-preemptive`: once started, a process runs to completion.
    ```
       P1 = 24 , P2 = 3 , P3 = 3   (all arrive at 0)

       |          P1          |P2 |P3 |
       0                     24  27  30

       Waiting : P1 = 0 , P2 = 24 , P3 = 27
       Average waiting time = 51 / 3 = 17.00

       If the order were P2, P3, P1 instead :
       |P2 |P3 |          P1          |
       0   3   6                     30
       Average waiting time = 9 / 3 = 3.00
    ```
    - The same three processes give 17.00 or 3.00 depending only on the order. This is the `convoy effect`: one long process at the front makes every short one wait.
    ```
       Advantages    : simplest to implement ; fair in arrival order ;
                       no starvation
       Disadvantages : poor average waiting time ; convoy effect ;
                       bad for interactive systems
    ```

    (iii) Priority scheduling
    - Each process is given a `priority number`, and the highest-priority process runs first. Ties are broken by FCFS.
    - Exists in both forms: `non-preemptive` (the running process keeps the CPU) and `preemptive` (a higher-priority arrival takes it away).
    ```
       Process  Burst  Priority (1 = highest)
         P1      10       3
         P2       1       1
         P3       2       4
         P4       5       2

       Non-preemptive order : P2(1) , P4(2) , P1(3) , P3(4)

       |P2|   P4   |     P1     | P3 |
       0  1        6           16   18

       Waiting : P2 = 0 , P4 = 1 , P1 = 6 , P3 = 16
       Average waiting time = 23 / 4 = 5.75
    ```
    - Priority may be `internal` (computed from memory needs, burst time, I/O ratio) or `external` (set by the user, the department or the amount paid).
    ```
       Advantages    : important work is served first ; essential for
                       real-time systems
       Disadvantages : STARVATION - a low-priority process may never run

       Cure : AGEING - raise a process's priority the longer it waits.
              A process at priority 127 promoted one level every 15 minutes
              reaches priority 0 in about 32 hours - long, but FINITE.
    ```
    - `SJF is a special case of priority scheduling`, in which the priority is the inverse of the predicted burst time.

    Comparison

    | Point | Round Robin | FCFS | Priority |
    |---|---|---|---|
    | Preemptive | Yes | No | Both forms |
    | Selection | Time quantum, in turn | Arrival order | Highest priority |
    | Starvation | `No` | No | `Yes` — cured by ageing |
    | Average waiting | Moderate | Poor | Depends |
    | Response time | `Best` | Poor | Good for high priority |
    | Overhead | High — many switches | Lowest | Moderate |
    | Best for | Interactive, time sharing | Batch | Real-time systems |

24. **Calculate the average waiting time and total turn around time in: (i) Non Preemptive SJF (ii) Preemptive SJF** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*

Answer: The process table is not printed with the question, so the standard set below is used. The method applies to any data.
    ```
       Process   Arrival Time   Burst Time
         P1           0             5
         P2           1             3
         P3           2             8
         P4           3             6
    ```
    ```
       Turnaround time = Completion - Arrival
       Waiting time    = Turnaround - Burst
    ```

    (i) Non-preemptive SJF
    - At each decision point the shortest job among those already arrived is chosen, and it then runs to completion.
    ```
       t = 0  : only P1 has arrived           -> P1 runs 0 to 5
       t = 5  : ready P2(3), P3(8), P4(6)     -> shortest P2 -> 5 to 8
       t = 8  : ready P3(8), P4(6)            -> shortest P4 -> 8 to 14
       t = 14 : only P3 left                  -> 14 to 22

       |   P1   |  P2  |    P4    |     P3     |
       0        5      8         14           22
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P1        0       5         5           5         0
         P2        1       3         8           7         4
         P3        2       8        22          20        12
         P4        3       6        14          11         5
                                            ----------  --------
       Total                                      43        21

       Average waiting time    = 21 / 4 =  5.25 units
       Average turnaround time = 43 / 4 = 10.75 units
       Total turnaround time   = 43 units
    ```

    (ii) Preemptive SJF — Shortest Remaining Time First
    - At every arrival the new process's burst is compared with the `remaining` time of the running one, and the CPU is switched if the newcomer is shorter.
    ```
       t = 0 : only P1(5)                       -> P1 runs
       t = 1 : P2 arrives with 3 ; P1 has 4 left
               3 < 4  -> PREEMPT , P2 runs
       t = 2 : P3 arrives with 8 ; P2 has 2 left -> no preemption
       t = 3 : P4 arrives with 6 ; P2 has 1 left -> no preemption
       t = 4 : P2 finishes. Remaining P1(4), P3(8), P4(6)
               shortest is P1 -> runs 4 to 8
       t = 8 : remaining P3(8), P4(6) -> P4 runs 8 to 14
       t = 14: P3 runs 14 to 22

       |P1|  P2  |   P1   |    P4    |     P3     |
       0  1      4        8         14           22
    ```
    ```
       Process  Arrival  Burst  Completion  Turnaround  Waiting
         P1        0       5         8           8         3
         P2        1       3         4           3         0
         P3        2       8        22          20        12
         P4        3       6        14          11         5
                                            ----------  --------
       Total                                      42        20

       Average waiting time    = 20 / 4 =  5.00 units
       Average turnaround time = 42 / 4 = 10.50 units
       Total turnaround time   = 42 units
    ```

    Comparison

    | Metric | Non-preemptive SJF | Preemptive SJF (SRTF) |
    |---|---|---|
    | Average waiting time | 5.25 | `5.00` |
    | Average turnaround time | 10.75 | `10.50` |
    | Total turnaround time | 43 | `42` |
    | Context switches | 3 | 4 |
    | Optimality | Optimal among non-preemptive | `Globally optimal` |

    - `SRTF is always at least as good` as non-preemptive SJF on average waiting time, because it can react to a short job that arrives after the CPU has been given away. Here P2 arrives at t = 1 with a burst of 3, shorter than P1's remaining 4, and letting it in immediately saves time for everyone.
    - The price is more `context switches` — P1 alone is switched out and back — and each switch is pure overhead.
    - Both forms share the same two weaknesses: the burst time must be `predicted` in a real system, and long processes can `starve`. The cure for starvation is `ageing`, which gradually raises a waiting process's priority.

25. **What is turnaround time of a process? Difference between FAT32 and NTFS?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1279 (ET: N/A)]*

Answer: Turnaround time
    - `Turnaround time` is the `total time a process spends in the system` — from the moment it is submitted until the moment it finishes.
    ```
       Turnaround time = Completion time - Arrival time

       It can also be written as :

       Turnaround time = Waiting time + Burst time + I/O time
    ```
    - It measures the whole experience from the user's point of view, so it is one of the main criteria a scheduling algorithm tries to `minimise`.
    ```
       Example :
          A process arrives at t = 2 and completes at t = 17

          Turnaround time = 17 - 2 = 15 ms
          If its burst time was 6 ms , its waiting time was 15 - 6 = 9 ms
    ```

    The related timing terms
    ```
       Arrival time     : when the process enters the ready queue
       Burst time       : how long it actually needs the CPU
       Completion time  : when it finishes
       Waiting time     : total time spent in the ready queue
                          = Turnaround - Burst
       Response time    : arrival to the FIRST time it gets the CPU
       Throughput       : processes completed per unit time
    ```
    - The distinction that matters: `response time` is what an interactive user feels, while `turnaround time` is what a batch job's owner cares about. Round Robin optimises the first; SJF optimises the second.

    FAT32 versus NTFS

    `FAT32` (File Allocation Table, 32-bit) is the older, simpler filesystem introduced with Windows 95 OSR2. `NTFS` (New Technology File System) came with Windows NT and is the standard for Windows today.

    | Point | FAT32 | NTFS |
    |---|---|---|
    | Full form | File Allocation Table 32 | New Technology File System |
    | Maximum file size | `4 GB` | 16 TB (practically unlimited) |
    | Maximum partition size | 2 TB (32 GB to format in Windows) | 256 TB |
    | File permissions | `None` | Yes — full ACLs per user and group |
    | Encryption | No | Yes — EFS, and BitLocker |
    | Compression | No | Yes, built in |
    | Journaling | `No` | `Yes` — recovers after a crash |
    | Disk quotas | No | Yes |
    | Reliability | Poor — corruption on power loss | High — the journal replays the change |
    | Fragmentation | High | Lower, and it self-manages |
    | Filename length | 255 characters | 255 characters, full Unicode |
    | Cluster size | 4-32 KB | 4 KB typically |
    | Overhead | Very low | Higher |
    | Compatibility | `Universal` — Windows, macOS, Linux, cameras, TVs, car stereos | Windows fully; read-only on macOS; needs a driver on Linux |
    | Used for | USB pen drives, SD cards, embedded devices | Windows system and data drives |

    Why the 4 GB limit exists
    ```
       FAT32 stores a file's size in a 32-bit field.

       2^32 - 1 = 4,294,967,295 bytes = 4 GB - 1 byte

       This is why a 5 GB video file cannot be copied to a FAT32 pen drive,
       which is the most common practical encounter with the limitation.
    ```

    Why NTFS is more reliable — journaling
    ```
       Before changing the filesystem, NTFS writes the intended change to a
       LOG. If the power fails mid-operation, the log is replayed on the
       next boot and the filesystem is restored to a consistent state.

       FAT32 has no log. A power failure during a write can leave the file
       allocation table inconsistent, which is why chkdsk was so often
       needed on older Windows systems.
    ```

    Which to use
    ```
       FAT32 : small removable media that must work on EVERYTHING -
               a camera SD card, a car stereo USB stick

       exFAT : the modern replacement for FAT32 on removable media -
               no 4 GB limit, and still widely compatible

       NTFS  : Windows system drives and any large internal disk, where
               permissions, journaling and large files are needed
    ```

26. **Write various types of CPU scheduling. Describes a CPU scheduling method which has best performance.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 320]]*

Answer:
    Types of CPU Scheduling Algorithms:
    - 1. First-Come, First-Served (FCFS): Non-preemptive; processes are scheduled in order of arrival. Suffers from Convoy Effect.
    - 2. Shortest Job First (SJF) / Shortest Remaining Time First (SRTF): Allocates CPU to the process with the smallest CPU burst time (Non-preemptive SJF and Preemptive SRTF).
    - 3. Priority Scheduling: Allocates CPU based on priority levels; preemptive or non-preemptive. Suffers from starvation (mitigated via Aging).
    - 4. Round Robin (RR): Preemptive; uses a fixed time quantum ($q$) in a cyclic FIFO queue. Ideal for time-sharing systems.
    - 5. Multilevel Queue (MLQ) & Multilevel Feedback Queue (MLFQ): Partitions ready queue into multiple priority queues with dynamic process migration.

    CPU Scheduling Method with Best Performance:
    - Shortest Job First (SJF) / SRTF is provably optimal for minimizing average waiting time for a given set of processes.
    - How it works: By executing shortest jobs first, shorter processes release resources rapidly, drastically lowering the queue waiting time for all subsequent processes.
    - For interactive time-sharing systems, Round Robin (with an optimal time quantum where 80% of bursts are shorter than $q$) provides the best interactive responsiveness and fairness.

27. **Consider the following processes with their CPU burst times. Assume that all processes arrive at time t = 0 and are scheduled using the Non-Preemptive Shortest Job First (SJF) scheduling algorithm.** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*
(i) Calculate the completion time of each process (P1, P2, P3 and P4). (ii) Calculate the waiting time of each process and the average waiting time.

    | Process | Burst Time |
    |---|---|
    | P1 | 4 |
    | P2 | 2 |
    | P3 | 8 |
    | P4 | 6 |

    Answer: In non-preemptive SJF the scheduler picks the process with the smallest burst time among the arrived processes and runs it to completion. All four arrive at t = 0, so the execution order is simply the burst times in increasing order: P2 (2), P1 (4), P4 (6), P3 (8).

    Gantt chart
    ```
       | P2 |  P1  |   P4   |    P3    |
       0    2      6       12         20
    ```

    Formulas used (arrival time = 0 for all)
    ```
       Completion time (CT)  = time at which the process finishes
       Turnaround time (TAT) = CT - Arrival time = CT
       Waiting time (WT)     = TAT - Burst time
    ```

    (i) and (ii) Result table

    | Process | Burst | Completion (CT) | Turnaround (TAT) | Waiting (WT) |
    |---|---|---|---|---|
    | P2 | 2 | 2 | 2 | 0 |
    | P1 | 4 | 6 | 6 | 2 |
    | P4 | 6 | 12 | 12 | 6 |
    | P3 | 8 | 20 | 20 | 12 |

    - Average waiting time = (0 + 2 + 6 + 12) / 4 = 20 / 4 = 5 ms
    - Average turnaround time = (2 + 6 + 12 + 20) / 4 = 40 / 4 = 10 ms
    - SJF gives the minimum possible average waiting time for this set, which is why it is called optimal; the cost is that a long job like P3 can starve if short jobs keep arriving.

## OS Concepts & System Software (24)

1. **Difference Between Firmware and OS.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

   Answer:

   | Point | Firmware | Operating System |
   |---|---|---|
   | Storage | Stored in non-volatile memory (ROM/flash) on the device itself | Stored on disk, loaded into RAM at boot |
   | Purpose | Low-level control of specific hardware (e.g., BIOS, router firmware) | General-purpose management of all hardware and software resources |
   | Update frequency | Rarely updated | Regularly updated with patches and new versions |
   | Complexity | Small, simple, hardware-specific | Large, complex, supports many applications |
   | Example | BIOS/UEFI, a printer's internal software | Windows, Linux, macOS |

2. **Define: Socket, Kernel, Process, Program, Multiprogramming, Context Switching; Explain Preemptive Priority Scheduling algorithm with illustration; Explain LRU and NRU Page Replacement algorithm.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 302 (ET: BIBM)]*

   Answer:

   Definitions
   - Socket — an endpoint for network communication, identified by an IP address and port number.
   - Kernel — the core part of the OS that directly manages the CPU, memory and hardware, running in privileged mode.
   - Process — a program in execution, with its own memory space and resources.
   - Program — a passive set of instructions stored on disk; it becomes a process only once loaded and run.
   - Multiprogramming — keeping several programs in memory at once so the CPU always has something to run, maximising CPU utilisation.
   - Context switching — saving the state of the currently running process and loading another process's saved state, so the CPU can switch between them.

   Preemptive Priority Scheduling
   - Each process is assigned a priority; the CPU always runs the highest-priority ready process, and a running process is preempted immediately if a higher-priority process becomes ready.
   - Illustration: if P1 (priority 3) is running and P2 (priority 1, lower number = higher priority) arrives, the CPU immediately switches to P2, resuming P1 later.
   - Drawback: low-priority processes can starve; fixed by "aging" — gradually raising the priority of a process the longer it waits.

   LRU and NRU page replacement
   - LRU (Least Recently Used) — evicts the page that has not been used for the longest time, based on actual past access history.
   - NRU (Not Recently Used) — a cheaper approximation: pages are classified using reference and modify bits into four classes (not referenced/not modified, not referenced/modified, referenced/not modified, referenced/modified), and a page is evicted from the lowest non-empty class, avoiding the cost of tracking exact access order like true LRU.

3. **Explain how can multiprogramming be achieved on a uniprocessor system?** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 379 (ET: BUET)]*

   Answer: Multiprogramming on a single CPU is achieved by keeping several processes in memory simultaneously and rapidly switching the CPU between them, so it always has a ready process to execute.

   - When the running process needs to wait (e.g., for I/O), the OS immediately switches the CPU to another ready process instead of leaving it idle.
   - A timer interrupt also periodically forces a switch, so no single process can monopolise the CPU (this becomes time-sharing/multitasking).
   - The illusion of "simultaneous" execution comes purely from this fast switching (context switching), even though only one instruction from one process actually executes at any given instant on a uniprocessor.

4. **Write the difference between shell and kernel?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*

   Answer:

   | Point | Shell | Kernel |
   |---|---|---|
   | Role | A command-line interpreter — the user interface to the OS | The core of the OS, managing hardware, memory, processes |
   | Privilege | Runs in user mode | Runs in privileged (kernel) mode |
   | Interaction | Takes user commands and translates them into system calls | Executes system calls and directly controls hardware |
   | Examples | Bash, Zsh, PowerShell | Linux kernel, Windows NT kernel |
   | Replaceable | Yes, a user can switch shells easily | No, replacing it means replacing the OS itself |

5. **DOS কী? অপারেটিং সিস্টেমের কাজ ও প্রকারভেদ ব্যাখ্যা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 407 (ET: N/A)]*

   Answer:

   DOS (Disk Operating System) — an early single-user, single-tasking, command-line operating system (e.g., MS-DOS) that managed disk-based file storage and ran one program at a time.

   Functions of an operating system
   - Process management, memory management, file management, device (I/O) management, and security/access control.

   Types of operating system
   - Batch OS — processes jobs in batches with no user interaction during execution.
   - Time-sharing OS — rapidly switches the CPU among multiple interactive users, giving each the illusion of a dedicated system.
   - Distributed OS — manages a group of independent computers as a single coherent system.
   - Real-time OS — guarantees a response within a strict, predictable time limit (hard or soft real-time).
   - Network OS — manages data, users and security across a network of computers.
   - Mobile OS — designed for smartphones/tablets (Android, iOS).

6. **Write down the difference between Multitasking and Multiprocessing.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*

   Answer:

   | Point | Multitasking | Multiprocessing |
   |---|---|---|
   | Definition | Running multiple tasks/processes concurrently on one CPU via time-sharing | Using two or more CPUs/cores within one system to run tasks truly in parallel |
   | Hardware | Works with a single processor | Requires multiple processors or cores |
   | True parallelism | No — only one instruction runs at any instant | Yes — instructions from different processes run at the same instant on different cores |
   | Speed | Limited by one CPU's speed | Higher throughput possible from parallel execution |

7. **(b) What is the difference between micro kernel and macro kernel in the context of OS?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

   Answer:

   | Point | Microkernel | Monolithic (Macro) kernel |
   |---|---|---|
   | Design | Only essential services (IPC, basic scheduling, memory) run in kernel space; everything else runs as user-space servers | Most OS services (file system, device drivers, networking) run inside the kernel itself |
   | Size | Small | Large |
   | Reliability | A crashing service does not crash the kernel | A bug in any kernel component can crash the whole system |
   | Performance | Slower, due to more inter-process communication between services | Faster, since everything runs in the same address space |
   | Examples | Minix, QNX, seL4 | Linux, traditional Unix, older Windows kernels |

8. **অথবা, (ক) Blocking এবং Buffering OS এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 610 (ET: N/A)]*

   Answer:

   | Point | Blocking I/O | Buffering |
   |---|---|---|
   | What it is | The calling process is suspended until the I/O operation completes | A temporary memory area used to hold data while it is being transferred between a device and a process |
   | Purpose | Simplifies program logic — wait until data is ready | Smooths out speed differences between a fast CPU and a slower device, and reduces the number of actual I/O operations |
   | Effect on CPU | CPU is idle (or switched to another process) while blocked | CPU can keep working while data accumulates in the buffer |

9. **(গ) Real Time System বলতে কী বোঝায় ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*

   Answer: A real-time system is one in which correctness depends not only on the logical result of a computation but also on the time at which the result is produced — a late answer can be as wrong as an incorrect one.

   - Hard real-time — missing a deadline causes total system failure (e.g., an aircraft flight-control system, a pacemaker).
   - Soft real-time — missing a deadline degrades quality but the system still functions (e.g., video streaming, online gaming).

10. **Explain context switching in Operating System.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*

    Answer: Context switching is the mechanism of saving the CPU state (registers, program counter, stack pointer) of the currently running process into its PCB, and loading the saved state of another process, so execution can switch between processes.

    - Triggered by: a timer interrupt (time slice expiry), a higher-priority process becoming ready, or the running process blocking for I/O.
    - It is pure overhead — no useful instruction executes during the switch itself — so an OS tries to minimise both the frequency and cost of context switches.

11. **Which Operating system is considered as an Open source?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

    Answer: Linux (and its many distributions such as Ubuntu, Fedora, Debian) is the most well-known open-source operating system; its full source code is freely available for anyone to study, modify and redistribute under the GNU GPL license.

12. **What is kernel? Write down the objectives of kernel.** *[SPCB Sub-Assistant Programmer 2022 compact it 740 (ET: N/A)]*

    Answer: The kernel is the core component of an operating system, running in privileged mode with direct control over the CPU, memory and all hardware devices.

    Objectives of the kernel
    - Manage and schedule processes, deciding which one runs on the CPU and when.
    - Manage memory allocation between processes and provide virtual memory.
    - Provide a controlled interface (system calls) for applications to request services safely.
    - Manage devices through drivers, abstracting hardware details from applications.
    - Enforce protection and security between processes and users.

13. **IBM প্রতিষ্ঠান কর্তৃক কোন Operating System প্রস্তুত করা হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*

    Answer: IBM developed OS/2 (jointly with Microsoft initially, later solely by IBM), as well as z/OS and AIX for its mainframe and server hardware.

14. **Explain: Kernel, Cache, Virtual Memory and RAID.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 872-873 (ET: N/A)]*

    Answer:

    - Kernel — the core of the OS that manages the CPU, memory and hardware directly, running in privileged mode.
    - Cache — a small, fast memory layer between CPU and RAM that stores recently/frequently used data to speed up access.
    - Virtual Memory — a technique that gives each process a large, private address space, backed by disk when physical RAM is insufficient.
    - RAID (Redundant Array of Independent Disks) — combines multiple physical disks into one logical unit to improve performance (striping), reliability (mirroring/parity), or both.

15. **(a) Briefly describe the function that measure the efficiency of an operating system.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1025 (ET: N/A)]*

    Answer: The efficiency of an OS is typically measured through:

    - CPU utilisation — the percentage of time the CPU is actively doing useful work, not idle.
    - Throughput — the number of processes completed per unit time.
    - Turnaround time — the total time from a process's submission to its completion.
    - Waiting time — the total time a process spends in the ready queue.
    - Response time — the time from submitting a request to the first response being produced (important for interactive systems).

16. **What is the difference between micro kernel and macro kernel? What are the sub components of I/O manager in Windows NT?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1052-1053 (ET: BUET)]*

    Answer: (Microkernel vs monolithic kernel — same distinction as Q7 above.)

    Windows NT I/O Manager sub-components
    - Device drivers — control specific hardware devices.
    - File system drivers — handle NTFS, FAT and other file system formats.
    - Cache manager — caches file data to speed up repeated I/O.
    - Network drivers/redirectors — handle network file access.
    - Plug and Play manager and Power manager — closely cooperate with I/O manager for device detection and power states. <!-- verify -->

17. **What is operating System? What are the main components of operating System?** *[Bangladesh Competition Commission Programmer 2019 compact it 1059 (ET: DU)]*

    Answer: An operating system is system software that manages computer hardware and software resources and provides common services for application programs, acting as an intermediary between the user/applications and the hardware.

    Main components
    - Process management, Memory management, File system management, I/O (device) management, Security and access control, and the User interface (CLI/GUI).

18. **(গ) Operating System-এর সংগঠন সহ কাজ উল্লেখ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1067-1068 (ET: N/A)]*

    Answer: An OS is organised in layers (or modules): the kernel at the core (process, memory, device management), system call interface above it, and utility programs/shell/GUI as the outermost layer that users interact with directly.

    Main functions: process scheduling, memory allocation, file storage and retrieval, device/I/O control, security enforcement, and providing the user interface.

19. **(খ) Time shearing operating system and Real time operating system-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072 (ET: N/A)]*

    Answer:

    | Point | Time-sharing OS | Real-time OS |
    |---|---|---|
    | Goal | Fair, responsive service to many interactive users | Guaranteed response within a strict deadline |
    | Scheduling | Round robin / priority, fairness-oriented | Deadline-driven (e.g., rate-monotonic, EDF) |
    | Missing a deadline | Just feels slow, no failure | Can be a system failure (hard real-time) |
    | Example | A multi-user Unix server | Flight control system, pacemaker |

20. **(ক) মাল্টি প্রোগ্রামিং অপারেটিং সিস্টেম কী? সচিত্র বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1092 (ET: N/A)]*

    Answer: A multiprogramming operating system keeps several jobs in memory at once, running one on the CPU while the others wait, so that whenever the running job blocks for I/O, the CPU immediately switches to another ready job instead of sitting idle.

    ```mermaid
    flowchart TD
        M[Main Memory] --> J1[Job 1]
        M --> J2[Job 2]
        M --> J3[Job 3]
        J1 -.CPU switches among ready jobs.-> CPU[(CPU)]
        J2 -.-> CPU
        J3 -.-> CPU
    ```
    - This maximises CPU utilisation, since there is almost always some job ready to use the CPU while others are doing I/O.

21. **Discuss the Operating System architecture and how it works?** *[BINA Assistant Programmer 2019 compact it 1155 (ET: IBA)]*

    Answer: A typical OS architecture is layered: hardware at the bottom, the kernel directly above it (process, memory, device and file management), then the system-call interface, and finally shells/GUIs and user applications at the top.

    How it works
    - Applications request services through system calls, which trap into the kernel.
    - The kernel performs the privileged operation (e.g., reading a file, allocating memory) and returns control to the application.
    - The scheduler continuously decides which process gets the CPU, and the memory manager keeps each process's data safely isolated, giving the appearance of many programs running smoothly and securely together.

22. **Difference between Multiprocessing and Multitasking.** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1169 (ET: N/A)]*

    Answer: (Same distinction as Q6 above.)

    - Multitasking runs many tasks concurrently on a single CPU via rapid switching; multiprocessing uses multiple physical CPUs/cores to run tasks truly simultaneously, giving genuine parallelism and higher throughput.

23. **Difference between Multitasking and Multiprogramming.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*

    Answer:

    | Point | Multiprogramming | Multitasking |
    |---|---|---|
    | Goal | Maximise CPU utilisation by never leaving it idle | Give the illusion of several programs running at once, for user responsiveness |
    | Switching trigger | Mainly when a job blocks for I/O | Also uses a timer, switching even if a job has not blocked, for fairness |
    | User interaction | Originally batch-oriented, no interactivity | Interactive, time-shared among users/tasks |
    | Relationship | The foundational concept | An evolution/refinement of multiprogramming with time-slicing for responsiveness |

24. **Explain the functionalities of operating system.** *[ICT Ministry Assistant Programmer 2017 compact it 1239-1240 (ET: N/A)]*

    Answer: Core functionalities of an operating system:

    - Process management — creating, scheduling and terminating processes, and providing synchronisation.
    - Memory management — allocating and tracking memory, and implementing virtual memory.
    - File system management — organising, storing, naming and protecting files on storage devices.
    - Device/I/O management — controlling hardware devices through drivers and buffering/spooling.
    - Security and protection — authenticating users and controlling access to resources.
    - User interface — providing a CLI or GUI so users and programs can interact with the system.

## Deadlock & Resource Allocation (23)

1. **What is Deadlock? Given a scenery and find out the process is face deadlock sitiation?** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)]*

   Answer: A deadlock is a state where a set of processes are each waiting for a resource held by another process in the same set, so none of them can ever proceed — they wait forever in a circular chain.

   Example scenario
   - Process P1 holds resource R1 and requests R2.
   - Process P2 holds resource R2 and requests R1.
   - Neither can proceed: P1 waits for R2 (held by P2), and P2 waits for R1 (held by P1) — a circular wait, so both processes are deadlocked.
   - This can be detected by drawing a Resource Allocation Graph: a cycle `P1 -> R2 -> P2 -> R1 -> P1` confirms the deadlock.

2. **The four conditions that are necessary for a resource deadlock to occur are mutual exclusion, hold and wait, no preemption and circular wait. Give an example to show that these conditions are not sufficient for a resource deadlock to occur.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*

   Answer: All four conditions are necessary, but they only describe a "waits-for" cycle among requests — an actual deadlock also depends on the specific instance counts and requests, so the same four conditions can sometimes be present without an unresolvable deadlock. <!-- verify -->

   - Example: two processes each hold one instance of a resource type that has 2 total instances, and each requests one more instance of the SAME type. If the resource type has multiple identical instances and none becomes free, this looks like the four conditions hold, but if one process's request could still be satisfied from a free instance elsewhere in the system, the "cycle" in the graph does not always guarantee deadlock unless every resource type involved has only the exact number of instances that makes the cycle unbreakable.
   - The precise textbook counterexample: in a resource-allocation graph with multiple instances per resource type, a cycle is necessary but not sufficient for deadlock — if some instances of the resources in the cycle are still available elsewhere, the waiting processes may still be satisfied and the system escapes deadlock even though a cycle exists.

3. **(a) Define operating system. Why resource allocation graph used for deadlock detection?** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*

   Answer:

   - Operating system: system software that manages a computer's hardware and software resources and provides common services (process, memory, file and device management) for application programs.
   - Why a Resource Allocation Graph (RAG) is used: it visually represents which process holds which resource and which process is requesting which resource, using process nodes, resource nodes, assignment edges and request edges. If the graph contains a cycle (and each resource type has only one instance), that cycle proves a deadlock exists, making detection systematic instead of manual reasoning about every process.

4. **What is Deadlock? Write Conditions for Deadlock and also write Deadlock.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*

   Answer: A deadlock is a situation where a group of processes are permanently blocked, each waiting for a resource that is held by another process in the same group.

   The four necessary conditions (Coffman conditions)
   - Mutual exclusion — at least one resource must be non-shareable.
   - Hold and wait — a process holds a resource while waiting for another.
   - No preemption — a resource cannot be forcibly taken away.
   - Circular wait — a closed chain of processes, each waiting for a resource held by the next.

5. **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). (a) Need matrix (b) Safe state or Unsafe. Snapshot at time T_0.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1321 (ET: DU)]*

   Answer: The exact snapshot numbers were not printed with the question, so the standard textbook Banker's Algorithm example (Silberschatz) is used to show the method.

   Allocation, Max and Need (Need = Max − Allocation)

   | Process | Allocation (A B C) | Max (A B C) | Need (A B C) |
   |---|---|---|---|
   | P0 | 0 1 0 | 7 5 3 | 7 4 3 |
   | P1 | 2 0 0 | 3 2 2 | 1 2 2 |
   | P2 | 3 0 2 | 9 0 2 | 6 0 0 |
   | P3 | 2 1 1 | 2 2 2 | 0 1 1 |
   | P4 | 0 0 2 | 4 3 3 | 4 3 1 |

   Available = (3, 3, 2) (Total resources 10,5,7 minus the sum of each Allocation column)

   (b) Safety check
   - P1: Need(1,2,2) ≤ Available(3,3,2)? Yes. Release P1 → Available = (5,3,2).
   - P3: Need(0,1,1) ≤ (5,3,2)? Yes. Release P3 → Available = (7,4,3).
   - P0: Need(7,4,3) ≤ (7,4,3)? Yes. Release P0 → Available = (7,5,3).
   - P2: Need(6,0,0) ≤ (7,5,3)? Yes. Release P2 → Available = (10,5,5).
   - P4: Need(4,3,1) ≤ (10,5,5)? Yes.

   - Safe sequence found: `<P1, P3, P0, P2, P4>`, so the system is in a `safe state` — no deadlock.

6. **(a) Explain Circular wait deadlock.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 415 (ET: BUET)]*

   Answer: Circular wait is one of the four necessary conditions for deadlock: a set of processes `{P0, P1, ..., Pn}` exists such that P0 is waiting for a resource held by P1, P1 is waiting for a resource held by P2, and so on, until Pn is waiting for a resource held by P0 — closing the loop.

   - Because every process in the cycle is waiting for the next one, and none will ever release its held resource, the entire cycle is permanently stuck.
   - It can be broken by imposing a total ordering on resource types and requiring every process to request resources only in increasing order — this makes a circular chain of waits mathematically impossible.

7. **Give the necessary conditions for deadlock to occur. Is it possible to have deadlock involving only a single process? Explain your answer.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 422 (ET: BIBM)]*

   Answer: The four necessary conditions are mutual exclusion, hold and wait, no preemption, and circular wait (as listed above).

   Can a single process deadlock?
   - No, in the standard resource-deadlock model. Circular wait requires at least two processes forming a cycle; a single process cannot wait on a resource it itself is holding under normal request/allocation rules (most systems disallow a process from requesting a resource it already holds again in a way that would self-block).
   - The only exception is a self-imposed logical deadlock, such as a single-threaded program trying to acquire a lock it already holds (without reentrant locking support) — this is sometimes called self-deadlock, but it is not the classical multi-process resource deadlock defined by the four Coffman conditions. <!-- verify -->

8. **Deadlock এর চারটি শর্ত লিখ।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*

   Answer: The four necessary conditions for deadlock: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.

9. **What is deadlock? Draw its diagram.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*

   Answer: A deadlock is a permanent blocking state where each process in a set is waiting for a resource held by another process in the same set.

   ```mermaid
   flowchart LR
       P1((P1)) -->|holds| R1[R1]
       R1 -->|requested by| P2((P2))
       P2 -->|holds| R2[R2]
       R2 -->|requested by| P1
   ```
   - This is a Resource Allocation Graph. The cycle `P1 -> R1 -> P2 -> R2 -> P1` shows P1 and P2 are deadlocked, each waiting on a resource held by the other.

10. **(ক) Deadlock কী? Deadlock Handling করার বিভিন্ন উপায়সমূহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 413 (ET: N/A)]*

    Answer: A deadlock is a permanent stalemate among a set of processes, each holding a resource needed by another process in the set, none able to proceed.

    Ways to handle deadlock
    - Prevention — design the system so at least one of the four necessary conditions can never hold (e.g., request all resources at once, or impose a resource ordering to rule out circular wait).
    - Avoidance — grant a resource request only if it leaves the system in a safe state, using an algorithm like the Banker's Algorithm.
    - Detection and recovery — allow deadlocks to happen, periodically run a detection algorithm (cycle check in the resource-allocation graph), and recover by process termination or resource preemption.
    - Ignore the problem — the "ostrich algorithm", used by many general-purpose OSes (like Unix/Windows) since deadlocks are rare enough that the cost of prevention/avoidance is not worth it.

11. **What are the four necessary condition of deadlock in an operating system?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*

    Answer: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait — all four must hold simultaneously for a deadlock to occur.

12. **(a) What is deadlock in operating system (OS)? What are the four necessary and sufficient conditions behind deadlock?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

    Answer: A deadlock in an OS is a state in which two or more processes are each waiting indefinitely for an event (typically resource release) that can only be triggered by one of the other waiting processes, so none of them ever proceeds.

    - The four conditions (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait) are necessary — deadlock cannot occur unless all four hold. As shown earlier (Q2), they are not always strictly sufficient when multiple instances of a resource exist, but for single-instance resource types, all four holding together does guarantee deadlock.

13. **(b) A system has P processes each needing a maximum of m resources and a total of r resources available. Which conditions must hold to make the system deadlock free?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*

    Answer: A sufficient condition for deadlock freedom in this simple model:

    - `r ≥ P × (m − 1) + 1`
    - Reasoning: if every process can hold at most `(m − 1)` resources without being able to complete, then even in the worst case (every process holds `m−1` resources and is blocked waiting for one more), the system needs `P × (m−1)` resources tied up. One additional resource `(+1)` guarantees that at least one process can always get its final resource, complete, and release everything it holds — breaking any potential circular wait.

14. **Name and define characteristics properties of the Deadlock situation in a computer system.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

    Answer: The characteristic properties are the four necessary (Coffman) conditions:

    - Mutual Exclusion — a resource can be held by only one process at a time.
    - Hold and Wait — a process holding at least one resource is waiting to acquire additional resources held by others.
    - No Preemption — a resource can be released only voluntarily by the process holding it.
    - Circular Wait — a closed chain of two or more processes, each waiting for a resource held by the next member of the chain.

15. **(b) What are the conditions for deadlock situations? Explain briefly.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*

    Answer: (Same four conditions, briefly explained.)

    - Mutual exclusion: at least one resource type must be non-shareable.
    - Hold and wait: processes keep already-granted resources while requesting more.
    - No preemption: resources can only be released voluntarily.
    - Circular wait: a cyclic chain of processes each waiting on the next.
    - All four together create a permanent standstill with no process able to make progress.

16. **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). Snapshot at time T_0. Check that Request ≤ Available. Executing safety algorithm shows that sequence ⟨P_1, P_3, P_4, P_0, P_2⟩ satisfies safety requirement.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 855 (ET: N/A)]*

    Answer: Using the same standard snapshot as Q5 above (Available = (3,3,2), Need computed as Max − Allocation), the alternative sequence given in the question can also be verified as safe.

    - P1: Need(1,2,2) ≤ (3,3,2)? Yes → Available becomes (5,3,2).
    - P3: Need(0,1,1) ≤ (5,3,2)? Yes → Available becomes (7,4,3).
    - P4: Need(4,3,1) ≤ (7,4,3)? Yes → Available becomes (7,4,5).
    - P0: Need(7,4,3) ≤ (7,4,5)? Yes → Available becomes (7,5,5).
    - P2: Need(6,0,0) ≤ (7,5,5)? Yes.

    - The sequence `<P1, P3, P4, P0, P2>` does indeed satisfy the safety requirement — every process's Need is covered by Available at its turn, confirming the system is in a safe state. Note that a system can have more than one valid safe sequence; this and the `<P1,P3,P0,P2,P4>` sequence from Q5 are both valid.

17. **(a) What is Artificial Intelligence (AI)? What are the necessary conditions for a deadlock in an operating system?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*

    Answer:

    - Artificial Intelligence (AI): the branch of computer science concerned with building systems that can perform tasks normally requiring human intelligence, such as learning, reasoning and decision-making.
    - Necessary conditions for deadlock: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.

18. **What is Deadlock? Explain two situations where deadlock condition occurs.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*

    Answer: A deadlock is a state where a set of processes are blocked forever, each holding a resource needed by another process in the same set.

    Two example situations
    - Two processes each hold one of two printers and each request the other's printer — neither can proceed (classic circular wait).
    - Two database transactions each lock a different row and then try to update the row locked by the other, both waiting indefinitely for the other's lock to be released.

19. **A, B two resources. Two processes (P1 and P2) share these resources. When a process request for a resources, if that resource is free then it will be allocated with that resources. If the resources are not free then the process will halt. Now the scenario is:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 973 (ET: BUET)]*

    Answer: The exact request sequence was not printed with the question, so the standard two-process, two-resource deadlock scenario is shown.

    - P1 requests and is granted A; P2 requests and is granted B.
    - P1 then requests B (held by P2) and halts, waiting.
    - P2 then requests A (held by P1) and halts, waiting.
    - Neither process can proceed: P1 waits for B, held by P2, which is waiting for A, held by P1 — a circular wait, so P1 and P2 are deadlocked.

20. **What is Operating Systems Deadlock? কীভাবে Deadlock দূর করা যায়?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*

    Answer: A deadlock is a state where a group of processes are permanently blocked because each is waiting for a resource held by another member of the same group.

    Removing/handling a deadlock
    - Process termination — kill one or more processes in the cycle (abort all at once, or abort one at a time until the cycle breaks).
    - Resource preemption — forcibly take a resource from one process and give it to another, then roll the victim process back to a safe checkpoint.
    - Prevention/avoidance beforehand — stop deadlocks from ever forming, using techniques such as the Banker's Algorithm or resource ordering.

21. **(d) Define Deadlock. Write down the necessary conditions for deadlock.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*

    Answer: A deadlock is a situation in which two or more processes are unable to proceed because each is waiting for a resource that is held by another process in the same set, resulting in a permanent standstill.

    - Necessary conditions: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.

22. **Four condition of deadlock in Operating System. Suppose, n processes, P_1, P_2...P_n share m identical resource units which can be reserved and released one at a time. The maximum resources request of process P_i is S_i, where S_i>0. Which one is sufficient condition for ensuring that deadlock doesn't occur?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*

    Answer: The four conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.

    Sufficient condition for this scenario
    - The system is guaranteed deadlock-free if: `Σ S_i ≤ m + n − 1` for `i = 1` to `n`.
    - Reasoning: this ensures that at least one process can always be fully satisfied even if every other process has requested one less than its maximum — that process can finish, release its resources, and let the rest proceed in turn, exactly the logic behind the Banker's Algorithm's safety check.

23. **(b) What are the conditions for a deadlock situation?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*

    Answer: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait — all four must be true simultaneously for a deadlock to exist.

## Memory Management & Paging (18)

1. **A system uses 16 bit logical address and a page size of 1 KB.**
   **(i) How many pages are in logical address space?**
   **(ii) How many bits are used for the page number and offset?** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1437 (ET: BUET)]*

   Answer: Given
   ```
      Logical address size = 16 bits
      Page size            = 1 KB = 1024 bytes = 2^10 bytes
   ```

   (i) Number of pages in the logical address space
   ```
      Logical address space = 2^16 bytes = 65536 bytes = 64 KB

      Number of pages = logical address space / page size
                      = 2^16 / 2^10
                      = 2^6
                      = 64 pages
   ```

   (ii) Bits for the page number and the offset
   ```
      Offset bits = log2(page size) = log2(2^10) = 10 bits

      Page number bits = total bits - offset bits
                       = 16 - 10
                       = 6 bits

      Check : 2^6 = 64 pages , which matches part (i).
   ```

   Address format
   ```
      16-bit logical address :

      +---------------------+--------------------------+
      |  page number  (6)   |     offset  (10)         |
      +---------------------+--------------------------+
           bits 15 - 10            bits 9 - 0

      Example : logical address 1500 (decimal)

           page number = 1500 / 1024 = 1
           offset      = 1500 % 1024 = 476
           -> byte 476 of page 1
   ```

   Answer
   ```
      (i)  Number of pages = 64
      (ii) Page number = 6 bits , Offset = 10 bits
   ```
   - Note that the page table for this process needs `64 entries`, one per page, and that the `physical` address size does not affect either answer — the offset is shared by both, while the frame number replaces the page number.

2. **Consider a logical address space of 512 pages, each of 2-KB page size, mapped onto a physical memory containing 128 frames.**
   **a. How many bits are required in the logical address?**
   **b. How many bits are required in the physical address?** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1420 (ET: E-Zone)]*

   Answer: Given
   ```
      Logical address space = 512 pages
      Page size             = 2 KB = 2048 bytes = 2^11 bytes
      Physical memory       = 128 frames
      Frame size = page size = 2 KB = 2^11 bytes
   ```

   a. Bits required in the logical address
   ```
      Page number bits = log2(number of pages)
                       = log2(512) = log2(2^9)
                       = 9 bits

      Offset bits      = log2(page size)
                       = log2(2048) = log2(2^11)
                       = 11 bits

      Logical address  = page number bits + offset bits
                       = 9 + 11
                       = 20 bits
   ```
   ```
      Cross-check : logical address space = 512 * 2 KB = 1024 KB = 1 MB
                    1 MB = 2^20 bytes  ->  20 bits      correct
   ```

   b. Bits required in the physical address
   ```
      Frame number bits = log2(number of frames)
                        = log2(128) = log2(2^7)
                        = 7 bits

      Offset bits       = 11 bits    (frame size = page size)

      Physical address  = frame number bits + offset bits
                        = 7 + 11
                        = 18 bits
   ```
   ```
      Cross-check : physical memory = 128 * 2 KB = 256 KB = 2^18 bytes
                    -> 18 bits      correct
   ```

   Address formats
   ```
      LOGICAL  (20 bits)
      +------------------+----------------------+
      | page number (9)  |     offset (11)      |
      +------------------+----------------------+

      PHYSICAL (18 bits)
      +---------------+----------------------+
      | frame no (7)  |     offset (11)      |
      +---------------+----------------------+

      Translation : the PAGE TABLE replaces the 9-bit page number with a
      7-bit frame number. The OFFSET is copied through UNCHANGED.
   ```

   Answer
   ```
      a. Logical address  = 20 bits
      b. Physical address = 18 bits
   ```
   - The logical space (1 MB) is larger than the physical memory (256 KB), which is exactly the case `virtual memory` is built for — only the pages in use are kept resident and the rest stay on disk.

3. **(a) Consider a computer system with the following specifications:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*
 * Physical memory (RAM): 4\text{ GB}
 * Page size: 4\text{ KB}
 * Virtual address space: 32\text{ bits}
 * Page table entry size: 8\text{ bytes}
**Answer the following:**
 * **(i) How many pages are there in the virtual address space? Explain your answer.**
 * **(ii) What is the size of the page table? Explain your answer.**

   Answer: Given
   ```
      Physical memory (RAM)   = 4 GB
      Page size               = 4 KB = 2^12 bytes
      Virtual address space   = 32 bits
      Page table entry (PTE)  = 8 bytes
   ```

   (i) Number of pages in the virtual address space
   ```
      Virtual address space size = 2^32 bytes = 4 GB

      Number of pages = virtual address space / page size
                      = 2^32 / 2^12
                      = 2^20
                      = 1,048,576 pages   ( 1 M pages )
   ```
   - Why: a 32-bit address is split into a `page number` and an `offset`. The page size is `2^12`, so the low `12 bits` are the offset and the remaining `32 - 12 = 20 bits` are the page number. Twenty bits address `2^20` distinct pages.
   ```
      32-bit virtual address :

      +----------------------------+-------------------+
      |    page number  (20 bits)  |   offset (12)     |
      +----------------------------+-------------------+
   ```

   (ii) Size of the page table
   ```
      Page table size = number of pages * size of one entry
                      = 2^20 * 8 bytes
                      = 2^20 * 2^3
                      = 2^23 bytes
                      = 8 MB
   ```
   - Why: the page table needs `one entry per virtual page`, whether or not that page is resident. There are `2^20` pages and each entry is `8 bytes`, giving `8 MB` — `for every process`.
   ```
      The problem : 100 processes would need 800 MB of page tables in a
      4 GB machine, just to hold the tables. A single flat page table is
      therefore not practical.

      The fixes :
        MULTI-LEVEL PAGE TABLE - page the page table itself, so only the
             parts in use are resident.
        INVERTED PAGE TABLE    - one entry per FRAME, not per page ,
             so the size depends on RAM, not on the address space.
        LARGER PAGES           - 4 MB pages give 2^32 / 2^22 = 1024
             entries , a tiny table.
   ```

   Extra figures worth quoting
   ```
      Frames in physical memory = 4 GB / 4 KB = 2^32 / 2^12 = 2^20
                                = 1,048,576 frames

      Frame number bits = 20 , offset = 12
           -> physical address = 32 bits

      Here the virtual and physical spaces are the same size, so
      virtual memory buys ISOLATION and NO EXTERNAL FRAGMENTATION
      rather than extra capacity.
   ```

4. **Compare “Paging” and “Segmentation” memory management technique?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*

Answer: Comparison of paging and segmentation

   | Point | Paging | Segmentation |
   |---|---|---|
   | Division | Memory is split into `fixed-size` pages and frames | The process is split into `variable-size` segments |
   | Size decided by | The `hardware` — 4 KB, 8 KB and so on | The `programmer` / compiler, by logical unit |
   | Basis of division | `Physical` — a block of bytes with no meaning | `Logical` — code, data, stack, heap, a function |
   | Fragmentation | `Internal` only, in the last page | `External` — variable holes appear between segments |
   | User's view | `Invisible` to the programmer | `Visible` — it matches how the program is written |
   | Address form | `[ page number, offset ]`, one number split by bits | `[ segment number, offset ]`, two separate quantities |
   | Table used | `Page table` — page number to frame number | `Segment table` — base address and `limit` |
   | Offset check | Not needed; the offset cannot overflow a page | `Needed` — offset must be less than the limit |
   | Protection | Per page, so a page may mix code and data | `Natural` — a whole code segment is read-only |
   | Sharing | Possible but clumsy | `Easy` — share a whole library segment |
   | Compaction | Never needed | Sometimes needed, to close external holes |

   How the addresses are translated
   ```
      PAGING - the address is ONE number, split by BIT POSITION :

           +----------------+-----------+
           | page number p  | offset d  |
           +----------------+-----------+
                    |
             page table[p] = f
                    |
           physical = f * page size + d


      SEGMENTATION - the address is TWO quantities :

           +----------------+-----------+
           | segment no  s  | offset d  |
           +----------------+-----------+
                    |
           segment table[s] = ( base , limit )

           if d >= limit  ->  TRAP : addressing error
           else physical  =  base + d
   ```

   Why segmentation suffers external fragmentation
   ```
      Segments have different sizes, so freeing one leaves a HOLE :

      +--------+------+----------+-----+----------+
      | seg A  | FREE |  seg C   | FREE|  seg E   |
      |  40 K  | 20 K |   60 K   | 30 K|   50 K   |
      +--------+------+----------+-----+----------+

      50 K is free in total, but a 45 K segment will not fit in either
      hole. Paging never has this problem - ANY free frame fits ANY page.
   ```

   - What is used in practice: `paged segmentation`. Memory is seen as segments by the program, and each segment is then paged, so the design keeps segmentation's logical protection and sharing while paging removes the external fragmentation. The x86 architecture works this way.

5. **The __________ swaps process in and out of the memory.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: The blank is filled by the `medium-term scheduler` (also called the `swapper`).
   ```
      The MEDIUM-TERM SCHEDULER swaps processes in and out of memory.
   ```

   The three schedulers
   ```
      LONG-TERM SCHEDULER   (job scheduler)
           Decides which jobs from the job pool are ADMITTED into memory.
           Controls the DEGREE OF MULTIPROGRAMMING.
           Runs rarely - seconds or minutes apart.

      MEDIUM-TERM SCHEDULER (swapper)
           SWAPS OUT a process from RAM to disk , and SWAPS IT IN later.
           Reduces the degree of multiprogramming when memory is tight.
           Runs occasionally.

      SHORT-TERM SCHEDULER  (CPU scheduler)
           Picks which READY process gets the CPU next.
           Runs very often - every few milliseconds.
   ```

   What swapping does
   ```
      RAM                              DISK (swap space / backing store)
      +-------------+                  +-------------------+
      |  process A  | ---- swap out -->|    process A      |
      +-------------+                  +-------------------+
      |  process B  | <--- swap in ----|    process C      |
      +-------------+                  +-------------------+
   ```
   - A swapped-out process moves to the `suspended` state, its memory is freed for others, and its whole image (or the pages it holds) is written to the `swap space`.

   Why it is done
   - To free RAM when memory is over-committed, and to lower the `degree of multiprogramming` when the system starts `thrashing`.
   - To move a low-priority or long-blocked process out so an urgent one can run.

   - Note the wording used in different books: some call the medium-term scheduler simply the `swapper`, and in a demand-paged system the same job is done page by page by the `pager`, which brings in individual pages instead of whole processes.

6. **Difference between Paging and Segmentation.** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*

Answer: Difference between paging and segmentation

   | Point | Paging | Segmentation |
   |---|---|---|
   | Division | Memory in `fixed-size` pages and frames | Process in `variable-size` segments |
   | Size decided by | `Hardware` — 4 KB, 8 KB and so on | `Programmer` / compiler, by logical unit |
   | Basis | `Physical` — a plain block of bytes | `Logical` — code, data, stack, heap |
   | Fragmentation | `Internal`, in the last page only | `External`, holes between segments |
   | Visible to user? | `No`, fully transparent | `Yes`, matches the program's structure |
   | Address | `[ page number, offset ]` — one number split by bits | `[ segment number, offset ]` — two quantities |
   | Table | `Page table` — page to frame | `Segment table` — base and `limit` |
   | Limit check | Not needed | `Needed` — offset must be below the limit |
   | Protection and sharing | Per page; a page may mix code and data | `Natural` — a whole code segment is read-only and shareable |

   Address translation compared
   ```
      PAGING - ONE number, split by BIT POSITION

           +---------------+-----------+
           | page number p | offset d  |
           +---------------+-----------+
                   |
            page table[p] = f
                   |
           physical = f * page size + d


      SEGMENTATION - TWO quantities, with a bounds check

           +---------------+-----------+
           | segment no s  | offset d  |
           +---------------+-----------+
                   |
           segment table[s] = ( base , limit )

           if d >= limit -> TRAP , addressing error
           else physical = base + d
   ```

   Why segmentation gives external fragmentation
   ```
      +--------+------+----------+------+----------+
      | seg A  | FREE |  seg C   | FREE |  seg E   |
      |  40 K  | 20 K |   60 K   | 30 K |   50 K   |
      +--------+------+----------+------+----------+

      50 K is free , but a 45 K segment fits in NEITHER hole.
      Paging cannot have this problem - any free frame fits any page.
   ```

   - In practice both are combined as `paged segmentation`: the program sees segments, and each segment is then paged. This keeps segmentation's logical protection and sharing while paging removes external fragmentation. The x86 architecture works this way.

7. **(ক) Swapping কী? Internal এবং External Fragmentation এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What swapping is
   - `Swapping` is moving a whole process out of RAM to the disk (the `swap space` or `backing store`) and bringing it back later. It frees memory for other processes when RAM is short.
   ```
      RAM                              DISK (swap space)
      +-------------+                  +----------------+
      |  process A  | ---- swap out -->|   process A    |
      +-------------+                  +----------------+
      |  process B  | <--- swap in ----|   process C    |
      +-------------+                  +----------------+
   ```
   - It is done by the `medium-term scheduler`, also called the `swapper`. A swapped-out process goes to the `suspended` state. It is used to lower the degree of multiprogramming when the system is short of memory or is `thrashing`.
   - The cost is high — the whole process image is written and read back — so modern systems swap `pages` instead of whole processes, which is `demand paging`.

   Difference between internal and external fragmentation

   | Point | Internal fragmentation | External fragmentation |
   |---|---|---|
   | What it is | Wasted space `inside` an allocated block | Free space `between` allocated blocks |
   | Cause | The block given is `larger` than requested | Free memory is split into `scattered small holes` |
   | Where it occurs | `Fixed-size` allocation — paging, fixed partitions | `Variable-size` allocation — segmentation, dynamic partitions |
   | Is the space usable? | No — it belongs to the process already | Yes in total, but `not as one piece` |
   | Cure | Use a smaller block size | `Compaction`, or use `paging` |
   | Present in paging? | `Yes`, in the last page | `No` — any free frame fits any page |

   Internal fragmentation
   ```
      Page size = 4 KB , process size = 10 KB

           page 0 : 4 KB  full
           page 1 : 4 KB  full
           page 2 : 2 KB used , 2 KB WASTED   <- internal fragmentation

      The 2 KB belongs to the process and cannot be given to anyone else.
      On average the waste is HALF A PAGE per process.
   ```

   External fragmentation
   ```
      +--------+------+----------+------+--------+
      | proc A | FREE |  proc C  | FREE | proc E |
      |  40 K  | 20 K |   60 K   | 30 K |  50 K  |
      +--------+------+----------+------+--------+

      Total free = 50 K , but a 45 K process fits in NEITHER hole,
      because the free memory is not CONTIGUOUS.
   ```
   - The cure for external fragmentation is `compaction` — sliding the processes together to make one big hole — but it is slow, and it only works if addresses are relocated at run time. This is exactly why `paging` was adopted: it removes external fragmentation completely, at the price of a little internal fragmentation.

8. **Find out total number of pages, when page size 4KB and address space 32 bit.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 588 (ET: BUET)]*

Answer: Given
   ```
      Page size    = 4 KB = 4096 bytes = 2^12 bytes
      Address space = 32 bits , so the space is 2^32 bytes = 4 GB
   ```

   Calculation
   ```
      Number of pages = address space size / page size

                      = 2^32 / 2^12

                      = 2^(32 - 12)

                      = 2^20

                      = 1,048,576 pages     ( 1 M pages )
   ```

   Bit-split view of the same result
   ```
      Page size 2^12 -> the OFFSET takes the low 12 bits.
      The remaining 32 - 12 = 20 bits are the PAGE NUMBER.
      20 bits address 2^20 = 1,048,576 pages.

      32-bit address :

      +-----------------------------+------------------+
      |    page number (20 bits)    |   offset (12)    |
      +-----------------------------+------------------+
   ```

   Answer
   ```
      Total number of pages = 2^20 = 1,048,576  ( about 1 million )
   ```
   - One consequence worth noting: the page table needs `one entry per page`, so with an 8-byte entry it would occupy `2^20 * 8 = 8 MB` for every process. That is why real systems use `multi-level` or `inverted` page tables instead of one flat table.

9. **(ক) Paging এবং Segmentation এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 609 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Difference between paging and segmentation

   | Point | Paging | Segmentation |
   |---|---|---|
   | Division | Memory in `fixed-size` pages and frames | Process in `variable-size` segments |
   | Size decided by | `Hardware` — 4 KB, 8 KB and so on | `Programmer` / compiler, by logical unit |
   | Basis | `Physical` — a plain block of bytes | `Logical` — code, data, stack, heap |
   | Fragmentation | `Internal`, in the last page | `External`, holes between segments |
   | Visible to user? | `No`, fully transparent | `Yes`, matches the program's structure |
   | Address | `[ page number, offset ]` — one number split by bits | `[ segment number, offset ]` — two quantities |
   | Table | `Page table` — page to frame | `Segment table` — base and `limit` |
   | Limit check | Not needed | `Needed` — offset must be below the limit |
   | Protection and sharing | Per page; a page may mix code and data | `Natural` — a whole code segment is read-only and shareable |
   | Compaction | Never needed | Sometimes needed, to close holes |

   Address translation
   ```
      PAGING - ONE number, split by BIT POSITION

           +---------------+-----------+
           | page number p | offset d  |
           +---------------+-----------+
                   |
            page table[p] = f
                   |
           physical = f * page size + d


      SEGMENTATION - TWO quantities, with a bounds check

           +---------------+-----------+
           | segment no s  | offset d  |
           +---------------+-----------+
                   |
           segment table[s] = ( base , limit )

           if d >= limit -> TRAP , addressing error
           else physical = base + d
   ```

   Why segmentation causes external fragmentation
   ```
      +--------+------+----------+------+--------+
      | seg A  | FREE |  seg C   | FREE | seg E  |
      |  40 K  | 20 K |   60 K   | 30 K |  50 K  |
      +--------+------+----------+------+--------+

      50 K is free , but a 45 K segment fits in NEITHER hole.
      With paging, ANY free frame fits ANY page, so this cannot happen.
   ```

   - What is actually used is `paged segmentation`: the program sees segments, and each segment is then paged. That keeps segmentation's logical protection and sharing while paging removes the external fragmentation. The x86 architecture works this way.

10. **(খ) Operating System-এর Memory hierarchy সচিত্র বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 611 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What the memory hierarchy is
    - The `memory hierarchy` arranges storage in levels. Going down the pyramid the memory gets `larger and cheaper but slower`; going up it gets `faster but smaller and costlier`. The aim is to give the CPU the speed of the top level at close to the cost of the bottom level.

    Diagram
    ```
                            /\
                           /  \        REGISTERS
                          /    \       ~1 KB , < 1 ns , inside CPU
                         /------\
                        /        \     CACHE  L1 / L2 / L3
                       /          \    32 KB - 32 MB , 1-20 ns , SRAM
                      /------------\
                     /              \  MAIN MEMORY (RAM)
                    /                \ 4 - 64 GB , ~100 ns , DRAM
                   /------------------\
                  /                    \  SECONDARY STORAGE
                 /                      \ SSD / HDD , 256 GB - 4 TB
                /                        \ 0.1 ms - 10 ms
               /--------------------------\
              /                            \ TERTIARY / BACKUP
             /                              \ tape , optical , cloud
            /________________________________\ TB - PB , seconds

       UPWARD  : faster , smaller , costlier per byte , volatile
       DOWNWARD: slower , larger , cheaper per byte , non-volatile
    ```

    Level by level
    ```
       REGISTERS   Inside the CPU. Hold the operands the ALU is working on
                   right now. Managed by the COMPILER.

       CACHE       SRAM between the CPU and RAM. Holds recently used data
                   and instructions. Managed by HARDWARE.
                   L1 per core (split into instruction and data),
                   L2 per core, L3 shared.

       MAIN MEMORY DRAM. Holds the running processes. Managed by the
                   OPERATING SYSTEM. Volatile.

       SECONDARY   SSD or hard disk. Holds files and the SWAP SPACE.
                   Non-volatile. Managed by the FILE SYSTEM.

       TERTIARY    Tape, optical or cloud. For archive and backup.
    ```

    Why the hierarchy works — locality of reference
    ```
       TEMPORAL locality : an item just used is likely to be used again
                           -> keep it in the fast level
       SPATIAL  locality : neighbouring addresses are used next
                           -> fetch a whole BLOCK, not one word

       So a small fast level, filled with the right data, satisfies MOST
       references. The slow levels are touched rarely.
    ```

    The two mechanisms that connect the levels
    ```
       CACHE  <-> RAM   : managed by HARDWARE , unit = BLOCK (32-128 B)
                          a miss costs NANOSECONDS

       RAM   <-> DISK   : managed by the OS , unit = PAGE (4 KB)
                          a miss is a PAGE FAULT , costing MILLISECONDS
    ```
    ```
       Average access time = h * T1 + (1 - h) * T2

            h = hit ratio at the faster level

       Example : h = 0.9 , cache 10 ns , RAM 100 ns
            = 0.9 * 10 + 0.1 * 100 = 19 ns
            -> close to cache speed at RAM cost
    ```

11. **(খ) Internal এবং External fragmentation এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Difference between internal and external fragmentation

    | Point | Internal fragmentation | External fragmentation |
    |---|---|---|
    | What it is | Wasted space `inside` an allocated block | Free space `between` allocated blocks |
    | Cause | The block given is `bigger` than requested | Free memory is broken into `scattered small holes` |
    | Where it occurs | `Fixed-size` allocation — paging, fixed partitions | `Variable-size` allocation — segmentation, dynamic partitions |
    | Is the space usable? | No — it already belongs to the process | Yes in total, but `not as one piece` |
    | How it is measured | Block size − requested size | Total free memory − largest free hole |
    | Cure | Use a smaller block size | `Compaction`, or switch to `paging` |
    | Present in paging? | `Yes`, in the last page | `No` — any free frame fits any page |

    Internal fragmentation
    ```
       Page size = 4 KB , process size = 10 KB

            page 0 : 4 KB  fully used
            page 1 : 4 KB  fully used
            page 2 : 2 KB used , 2 KB WASTED   <- internal fragmentation

       That 2 KB is allocated to the process and cannot be given to
       anyone else. On average the waste is HALF A PAGE per process.
    ```

    External fragmentation
    ```
       +--------+------+----------+------+--------+
       | proc A | FREE |  proc C  | FREE | proc E |
       |  40 K  | 20 K |   60 K   | 30 K |  50 K  |
       +--------+------+----------+------+--------+

       Total free = 20 + 30 = 50 K
       Largest single hole = 30 K

       A 45 K process CANNOT be loaded, even though 50 K is free,
       because the free memory is not CONTIGUOUS.
    ```

    Compaction — the cure for external fragmentation
    ```
       BEFORE
       +--------+------+----------+------+--------+
       | proc A | FREE |  proc C  | FREE | proc E |
       +--------+------+----------+------+--------+

       AFTER  (processes slid together)
       +--------+----------+--------+----------------+
       | proc A |  proc C  | proc E |     FREE 50 K  |
       +--------+----------+--------+----------------+

       Now a 45 K process fits.
       Cost : all processes must be MOVED, which is slow, and it works
       only if addresses are relocated at RUN TIME (a relocation register).
    ```

    - The trade-off in one line: `paging removes external fragmentation completely but introduces a little internal fragmentation`, and since the loss is at most one page per process, that trade is almost always worth making. The 50 per cent rule for dynamic partitions makes the point — for every 2N blocks allocated, about N blocks' worth is lost to external fragmentation.

12. **(a) What is demand paging?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*

Answer: What demand paging is
    - `Demand paging` is a way of implementing virtual memory in which a page is brought into RAM `only when it is actually referenced`, not when the process starts. It is `lazy loading` — nothing is fetched until it is needed.
    ```
       Without demand paging : load the WHOLE program into RAM, then run.
       With demand paging    : load NOTHING at first ; fetch each page
                               only when the process touches it.
    ```

    How it works
    ```
       Every page table entry carries a VALID / INVALID bit :

            valid = 1  ->  the page is in a frame  -> access proceeds
            valid = 0  ->  the page is on disk     -> PAGE FAULT
    ```
    ```mermaid
    flowchart TD
        A[Process references a page] --> B{Valid bit = 1?}
        B -->|Yes| C[Access the frame - done]
        B -->|No| D[Page fault - trap to OS]
        D --> E{Free frame available?}
        E -->|No| F[Replace a victim, write back if dirty]
        E -->|Yes| G[Read the page from disk]
        F --> G
        G --> H[Update page table, valid bit = 1]
        H --> I[Restart the instruction]
    ```
    ```
       The page fault is serviced in this order :
       1. Trap to the OS ; save the process state.
       2. Check that the reference is LEGAL ; if not, kill the process.
       3. Find a free frame , or run the REPLACEMENT ALGORITHM to pick a
          victim. Write the victim back if it is DIRTY.
       4. Schedule the disk read and BLOCK the process, so the CPU runs
          someone else meanwhile.
       5. Update the page table and the TLB.
       6. RESTART the faulting instruction.
    ```

    Advantages
    - A process `starts faster`, because only the first few pages are loaded.
    - `Less RAM per process`, so more processes fit — a higher degree of multiprogramming and better CPU utilisation.
    - Pages that are never used — error handlers, unused features — are `never loaded at all`.
    - Programs `larger than RAM` can run.

    The cost
    ```
       Effective access time = (1 - p) * ma + p * (page fault time)

            ma = 100 ns , fault service = 8 ms , p = fault rate

       p = 0.001 :
            EAT = 0.999*100 + 0.001*8,000,000 = 8099.9 ns
                -> about 80 times slower than plain RAM access
    ```
    - So `p` must be extremely small. If processes get fewer frames than their `working sets`, the fault rate stays high and the system `thrashes`.

    - Related term: `pure demand paging` starts a process with `no` pages resident at all, so the very first instruction causes a fault. Real systems soften this with `prepaging` — bringing in a few neighbouring pages at once, since `spatial locality` makes them likely to be needed.

13. **In the given example, let us assume the jobs and the memory requirements as the following: Job1=90k, Job2=20k, Job3=50k, Job4=200k. Let the free pace memory allocation blocks are: Block1=50k, Block2=100k, Block3=90k, Block4=200k, Block5=50k.** *[Janata Bank Assistant System Administrator 2021 compact it 939-940 (ET: N/A)]*

Answer: The question gives the data but does not say which allocation strategy to apply, so all three standard strategies are worked out.
    ```
       Jobs (in order)   : J1 = 90 K , J2 = 20 K , J3 = 50 K , J4 = 200 K
       Free blocks       : B1 = 50 K , B2 = 100 K , B3 = 90 K ,
                           B4 = 200 K , B5 = 50 K
    ```

    (a) First Fit — take the first block big enough
    ```
       J1 = 90 K : B1=50 too small , B2=100 FITS       -> B2 , 10 K left
       J2 = 20 K : B1=50 FITS                          -> B1 , 30 K left
       J3 = 50 K : B1 has 30 , B2 has 10 , B3=90 FITS  -> B3 , 40 K left
       J4 = 200 K: B4=200 FITS                         -> B4 ,  0 K left

       Result
       +-------+---------+---------+-------------------+
       | Block |  Size   |   Job   |  Left over        |
       +-------+---------+---------+-------------------+
       |  B1   |   50 K  |   J2    |   30 K            |
       |  B2   |  100 K  |   J1    |   10 K            |
       |  B3   |   90 K  |   J3    |   40 K            |
       |  B4   |  200 K  |   J4    |    0 K            |
       |  B5   |   50 K  |    -    |   50 K unused     |
       +-------+---------+---------+-------------------+

       ALL 4 JOBS ALLOCATED.
       Internal fragmentation = 30 + 10 + 40 + 0 = 80 K
       Block B5 (50 K) stays completely free.
    ```

    (b) Best Fit — take the smallest block that is big enough
    ```
       J1 = 90 K : candidates B2=100 , B3=90 , B4=200 ; smallest = B3=90
                                                       -> B3 ,  0 K left
       J2 = 20 K : candidates B1=50 , B2=100 , B4=200 , B5=50 ;
                   smallest = B1=50 (first of the two 50 K)
                                                       -> B1 , 30 K left
       J3 = 50 K : candidates B2=100 , B4=200 , B5=50 ; smallest = B5=50
                                                       -> B5 ,  0 K left
       J4 = 200 K: candidates B4=200 ; smallest = B4   -> B4 ,  0 K left

       Result
       +-------+---------+---------+-------------------+
       | Block |  Size   |   Job   |  Left over        |
       +-------+---------+---------+-------------------+
       |  B1   |   50 K  |   J2    |   30 K            |
       |  B2   |  100 K  |    -    |  100 K unused     |
       |  B3   |   90 K  |   J1    |    0 K            |
       |  B4   |  200 K  |   J4    |    0 K            |
       |  B5   |   50 K  |   J3    |    0 K            |
       +-------+---------+---------+-------------------+

       ALL 4 JOBS ALLOCATED.
       Internal fragmentation = 30 K only - the BEST of the three.
       A whole 100 K block is left free for a future job.
    ```

    (c) Worst Fit — take the largest block available
    ```
       J1 = 90 K : largest = B4 = 200        -> B4 , 110 K left
       J2 = 20 K : largest = B4 rem 110      -> B4 ,  90 K left
       J3 = 50 K : largest = B2 = 100        -> B2 ,  50 K left
       J4 = 200 K: available now are
                   B1=50 , B2 rem 50 , B3=90 , B4 rem 90 , B5=50
                   the largest is only 90 K  -> J4 CANNOT BE ALLOCATED

       Result : only 3 of 4 jobs allocated.  J4 must WAIT.
    ```

    Comparison
    ```
       +------------+----------------+---------------------------+
       | Strategy   | Jobs placed    | Comment                   |
       +------------+----------------+---------------------------+
       | First Fit  | 4 of 4         | Fastest to compute        |
       | Best Fit   | 4 of 4         | Least waste , 30 K only   |
       | Worst Fit  | 3 of 4 , J4    | Worst - it broke up the   |
       |            | fails          | only 200 K block          |
       +------------+----------------+---------------------------+
    ```
    - The lesson this example teaches: `Worst Fit destroyed the one block large enough for the big job`. Best Fit did well here, though it is slower because the whole list must be scanned, and over time it tends to leave many tiny unusable holes. First Fit is the usual choice in practice — nearly as good and much faster.

14. **(ক) অপারেটিং সিস্টেম এর ক্ষেত্রে Swapping কী? কোন ক্ষেত্রে এটি ব্যবহৃত হয় লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What swapping is
    - `Swapping` is moving a whole process out of RAM to the disk and bringing it back later. The disk area used is called the `swap space` or `backing store`.
    ```
       RAM                              DISK (swap space)
       +-------------+                  +----------------+
       |  process A  | ---- swap out -->|   process A    |
       +-------------+                  +----------------+
       |  process B  | <--- swap in ----|   process C    |
       +-------------+                  +----------------+
    ```
    - `Swap out`: the process's memory image is written to disk and its frames are freed. The process moves to the `suspended` state.
    - `Swap in`: the image is read back into RAM (not necessarily to the same addresses, which is why run-time relocation is needed) and the process becomes `ready` again.
    - It is carried out by the `medium-term scheduler`, also called the `swapper`.

    ```mermaid
    stateDiagram-v2
        [*] --> Ready
        Ready --> Running: dispatch
        Running --> Ready: time slice over
        Running --> Blocked: I/O request
        Blocked --> Ready: I/O done
        Ready --> Suspended: swap out
        Suspended --> Ready: swap in
    ```

    Where swapping is used

    (a) When RAM is short
    - More processes have been admitted than memory can hold. Swapping one out frees its frames for the others.

    (b) To stop thrashing
    ```
       Too many processes -> each gets fewer frames than its WORKING SET
       -> page faults explode -> CPU idles.

       The cure is to SWAP OUT one or two processes, lowering the degree
       of multiprogramming so the rest get enough frames.
    ```

    (c) To favour a high-priority process
    - In `roll out, roll in`: a low-priority process is swapped out so an urgent one can be loaded and run at once, then the first is brought back.

    (d) When a process is blocked for a long time
    - A process waiting on slow I/O or user input is not going to run soon, so its frames are better used elsewhere.

    (e) In `hibernation`
    - The whole memory image of the system is written to disk so the machine can be powered off and resume from the same state.

    - Cost: swap time is dominated by transfer time (e.g. a 100MB process at 50MB/s = 4 seconds total) — enormous, so whole-process swapping is rare today. Modern systems swap `pages` instead (`demand paging`), writing out only unused pages; Linux still calls the disk area the `swap partition` but actually pages.

15. **(a) What do you mean by page table for memory management? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1129 (ET: N/A)]*

Answer: What a page table is
    - A `page table` is the data structure the operating system keeps `for each process` to record which `frame` of physical memory holds each of its `pages`. It is the map the MMU uses to turn a virtual address into a physical one.
    ```
       One entry per virtual page. The entry holds :

            FRAME NUMBER    - where the page actually is in RAM
            VALID / INVALID - is the page resident ?
            DIRTY (modify)  - has it been written to ?
            REFERENCED      - has it been used recently ? (for LRU)
            PROTECTION      - read / write / execute permissions
    ```

    How it is used
    ```
       virtual address  = [ page number p | offset d ]
                                    |
                            page table[p] = f
                                    |
       physical address = [ frame number f | offset d ]

       The OFFSET is copied through UNCHANGED. Only the page number is
       translated. The PTBR (page table base register) in the CPU points
       to the current process's table, and it is reloaded on every
       context switch.
    ```

    Example
    ```
       Page size = 1 KB = 1024 bytes.  Process P has 4 pages.

       PAGE TABLE of P                      PHYSICAL MEMORY
       +------+-------+-------+             +---------+ frame 0
       | page | frame | valid |             | page 2  |
       +------+-------+-------+             +---------+ frame 1
       |  0   |   3   |   1   |             |  free   |
       |  1   |   6   |   1   |             +---------+ frame 2
       |  2   |   0   |   1   |             |  free   |
       |  3   |   -   |   0   | on disk     +---------+ frame 3
       +------+-------+-------+             | page 0  |
                                            +---------+ ...
                                            +---------+ frame 6
                                            | page 1  |
                                            +---------+

       Translate virtual address 1500 :
            page number = 1500 / 1024 = 1
            offset      = 1500 % 1024 = 476
            page table[1] = frame 6 , valid = 1
            physical address = 6 * 1024 + 476 = 6144 + 476 = 6620

       Translate virtual address 3200 :
            page number = 3200 / 1024 = 3
            offset      = 3200 % 1024 = 128
            page table[3] : valid = 0   ->  PAGE FAULT
            the OS loads page 3 from disk, fills in the frame number,
            sets valid = 1, and restarts the instruction.
    ```

    Two practical problems and fixes: (1) `Speed` — the table is in RAM, so every reference needs two memory accesses; fixed by the `TLB`, a small associative cache of recent translations (≈98% hit ratio). (2) `Size` — a 32-bit space with 4KB pages needs 4MB per process; fixed by `multi-level` page tables (page the page table itself) or an `inverted page table` (one entry per frame, sized by RAM not address space).

16. **Why page are sizes always powers of 2?** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*

Answer: Page sizes are always a power of 2 so that the hardware can split a virtual address into a `page number` and an `offset` by `simply cutting the bit string`, with no division or multiplication at all.

    The reason
    ```
       If page size = 2^k , then for any virtual address :

            page number = address / 2^k   =  address >> k   (right shift)
            offset      = address % 2^k   =  address & (2^k - 1)  (mask)

       A shift and a mask are FREE in hardware - they are just wires.
       No arithmetic circuit is involved.
    ```
    ```
       The address does not even need to be "split" - the SAME BITS ARE
       ALREADY the page number and the offset :

       32-bit address , page size 4 KB = 2^12

       +----------------------------+-------------------+
       |   page number (20 bits)    |   offset (12)     |
       +----------------------------+-------------------+
            bits 31 - 12                 bits 11 - 0

       Address 0x00003ABC :
            offset      = 0xABC   (low 12 bits)
            page number = 0x00003 (the rest)
       No calculation was performed.
    ```

    What would happen with a non-power-of-2 size
    ```
       Suppose page size = 1000 bytes.

            page number = address / 1000     <- an actual DIVISION
            offset      = address % 1000     <- an actual REMAINDER

       Integer division needs many clock cycles, and address translation
       happens on EVERY memory reference - several times per instruction.
       The CPU would be crippled.
    ```

    Other benefits that follow
    ```
       1. The physical address is built by CONCATENATION, not arithmetic :
               physical = ( frame number << 12 ) | offset
          Again just wires - no adder.

       2. NO WASTED ADDRESSES. With 12 offset bits, all 4096 combinations
          are legal. With a 1000-byte page, offsets 1000-4095 would be
          invalid and would need a bounds check.

       3. The TLB and page table can be indexed by taking BIT FIELDS
          directly out of the address.

       4. Every page starts on a natural boundary, so the low k bits of a
          frame's base address are always 0 - useful for ALIGNMENT.
    ```

    - The same argument explains why `cache block sizes`, `frame sizes`, `disk sector sizes` and `TLB entry counts` are also powers of 2. Common page sizes are `4 KB (2^12)`, `2 MB (2^21)` and `1 GB (2^30)` for huge pages — every one a power of two.

17. **(a) Consider a computer system with the following specifications: 2+2=4** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72]]*
Physical memory (RAM): 4 GB, Page size: 4 KB, Virtual address space: 32 bits, Page table entry size: 8 bytes, Answer the following: (i) How many pages are there in the virtual address space? Explain your answer. (ii) What is the size of the page table? Explain your answer.

Answer:
    Given:
    - Virtual Address Space = $32\text{ bits} \implies 2^{32}\text{ bytes} = 4\text{ GB}$
    - Page Size = $4\text{ KB} = 4 \times 1024\text{ bytes} = 2^{12}\text{ bytes}$
    - Page Table Entry (PTE) Size = $8\text{ bytes}$
    - Physical Memory (RAM) = $4\text{ GB}$

    (i) Number of Pages in Virtual Address Space:
    $$\text{Number of Pages} = \frac{\text{Total Virtual Address Space}}{\text{Page Size}} = \frac{2^{32}\text{ bytes}}{2^{12}\text{ bytes}} = 2^{20} = 1,048,576\text{ pages (1 Mega Pages)}$$
    - Explanation: A 32-bit address space contains $2^{32}$ individual byte addresses. Dividing by $2^{12}$ bytes per page leaves 20 bits for the Page Number ($p$), yielding $2^{20}$ total virtual pages.

    (ii) Size of the Page Table:
    $$\text{Page Table Size} = \text{Number of Pages} \times \text{PTE Size} = 2^{20} \times 8\text{ bytes} = 8,388,608\text{ bytes} = 8\text{ MB}$$
    - Explanation: A single-level page table must store one entry for every virtual page. With $2^{20}$ entries of 8 bytes each, the total memory consumed by the page table is $2^{20} \times 8 = 8\text{ MB}$.

18. **What is Thrashing? How does it impact CPU performance and system efficiency?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 228]]*

Answer:
    Thrashing is a severe operating system degradation state where the system spends substantially more time swapping virtual memory pages between RAM and secondary storage (paging activity) than executing actual user processes.

    Causes of Thrashing:
    - Occurs when the degree of multiprogramming is excessively high, and the sum of the working sets of all active processes exceeds the total available physical memory frames.

    Impact on CPU Performance & System Efficiency:
    - CPU Utilization Collapses: Processes frequently encounter page faults, entering wait states for disk I/O. The CPU scheduler perceives low utilization and attempts to introduce more processes, accelerating system collapse.
    - System Unresponsiveness: Throughput drops near zero, and the system becomes completely frozen or unresponsive.

    Prevention Techniques:
    - Working Set Model: Ensure that a process is allocated sufficient frames to hold its active working set before dispatching.
    - Page Fault Frequency (PFF): Dynamically monitor page fault rates; allocate frames if PFF is too high, or suspend processes if memory is saturated.

## Virtual Memory & Page Replacement (Thrashing) (16)

1. **Consider the following page reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Assuming a system with 3 page frames initially empty, calculate the number of page faults using the following page replacement algorithms: (i) FIFO (First-In, First-Out), (ii) LRU (Least Recently Used), and (iii) Optimal Page Replacement.** *[BSCCPL AME 21-08-2026 (BUET)]*

   Answer:

   (i) FIFO — 15 page faults
   ```
   Ref:    7  0  1  2  0  3  0  4  2  3  0  3  2  1  2  0  1  7  0  1
   Fault:  F  F  F  F  .  F  F  F  F  F  F  .  .  F  F  .  .  F  F  F
   ```
   - FIFO always evicts the oldest-loaded page, regardless of how recently it was used, which is why it performs the worst of the three here.

   (ii) LRU — 12 page faults
   ```
   Ref:    7  0  1  2  0  3  0  4  2  3  0  3  2  1  2  0  1  7  0  1
   Fault:  F  F  F  F  .  F  .  F  F  F  F  .  .  F  .  F  .  F  .  .
   ```
   - LRU evicts the page not used for the longest time so far; it adapts to actual usage patterns and needs fewer faults than FIFO.

   (iii) Optimal — 9 page faults
   ```
   Ref:    7  0  1  2  0  3  0  4  2  3  0  3  2  1  2  0  1  7  0  1
   Fault:  F  F  F  F  .  F  .  F  .  .  F  .  .  F  .  .  .  F  .  .
   ```
   - Optimal always evicts the page that will not be used for the longest time in the future (or never again). It requires future knowledge, so it is not implementable in practice, but it gives the theoretical minimum number of faults — the benchmark other algorithms are measured against.
   - Result: `FIFO (15) > LRU (12) > Optimal (9)`, confirming the expected ordering.

2. **Explain the concept of thrashing in an operating system, describing how it occurs in a demand-paged virtual memory system and how it impacts CPU utilization and overall system performance.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1422 (ET: E-Zone)]*

   Answer: Thrashing is a state where the system spends most of its time swapping pages in and out of memory rather than executing actual process instructions, causing throughput to collapse.

   How it occurs
   - Too many processes are allowed to run concurrently (high degree of multiprogramming), and the combined working set of all active processes exceeds available physical frames.
   - Each process keeps causing page faults for pages that were just evicted to make room for another process's pages.

   Impact
   - CPU utilisation actually drops, because most processes are stuck waiting for page-in I/O rather than running.
   - The OS scheduler, seeing low CPU utilisation, mistakenly admits even more processes to "keep the CPU busy" — this makes the problem worse, not better, causing a feedback spiral.
   - Overall throughput approaches zero even though the CPU and disk are both extremely busy (with paging overhead, not useful work).

   ```mermaid
   flowchart LR
       A[More processes admitted] --> B[Less memory per process]
       B --> C[More page faults]
       C --> D[CPU idles waiting for disk]
       D --> A
   ```

   Fixes: the working-set model (give each process enough frames for its active working set) and page-fault-frequency control (suspend a process if its fault rate is too high).

3. **a) Write about notes on i) Virtual memory, and ii) Cache memory.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*

   Answer:

   (i) Virtual memory
   - A memory-management technique that gives each process the illusion of a large, contiguous address space, even though physical RAM may be much smaller, by keeping only the actively used pages in RAM and the rest on disk.
   - Implemented via paging and a page table that maps virtual addresses to physical frames; a page fault brings in a missing page on demand.
   - Benefits: allows programs larger than physical RAM to run, enables multiprogramming with process isolation, and simplifies memory allocation.

   (ii) Cache memory
   - A small, very fast memory (SRAM) placed between the CPU and main memory (RAM), holding copies of recently/frequently used data and instructions.
   - Exploits the principle of locality (temporal and spatial), so most memory references are served from the cache, much faster than a main-memory access.
   - Organised in levels (L1 closest and fastest/smallest, L2, L3 progressively larger and slower).

4. **Consider a reference string 4,7,6,1,2,7,2 the number of frames in the memory is 3. Using page Replacement Algorithm (LRU), find the number of page fault.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 391 (ET: BUET)]*

   Answer: 6 page faults.

   ```
   Ref:    4  7  6  1  2  7  2
   Fault:  F  F  F  F  F  F  .
   ```
   - Steps 1-6 are all faults because each new page (4, 7, 6, 1, 2, 7) has not been seen recently enough to still be in the 3 frames — by the time 7 is referenced again at step 6, it was already evicted (LRU order after step 4 is `[7,6,1]`, then step 5 evicts LRU=7 to load 2, giving `[6,1,2]`).
   - Step 7 (2) is a hit, since 2 was just loaded at step 5 and is still the most recently used.

5. **Why virtual memory needed?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 477 (ET: N/A)]*

   Answer:

   - Lets programs larger than physical RAM run, by keeping only actively used pages in memory.
   - Enables multiprogramming — many processes can be partially resident at once, increasing CPU utilisation.
   - Provides memory protection and isolation, since each process has its own virtual address space, unaware of others.
   - Simplifies programming, since a programmer does not need to manage overlays or manual memory swapping.
   - Allows efficient sharing of memory (e.g., shared libraries mapped into multiple processes' address spaces).

6. **Consider page reference string 1, 3, 0, 3, 5, 6, 3 with 3 page frames. Find the number of page faults.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*

   Answer: 6 page faults, using FIFO (the standard default algorithm when none is specified). <!-- verify -->

   ```
   Ref:    1  3  0  3  5  6  3
   Fault:  F  F  F  .  F  F  F
   ```
   - Frames fill as `[1,3,0]`. Step 4 (3) is a hit. Step 5 (5) evicts the oldest (1) → `[3,0,5]`. Step 6 (6) evicts oldest (3) → `[0,5,6]`. Step 7 (3) is now a fault since 3 was evicted → evicts oldest (0) → `[5,6,3]`.

7. **Difference between physical memory and virtual memory, also describe the advantages and disadvantages of virtual memory.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 553 (ET: BIBM)]*

   Answer:

   | Point | Physical memory | Virtual memory |
   |---|---|---|
   | What it is | The actual RAM chips installed in the machine | An abstraction giving each process its own large address space |
   | Size | Fixed, limited by installed hardware | Can appear larger than physical RAM (backed by disk) |
   | Addressing | Real physical addresses | Virtual addresses translated via page tables |
   | Speed | Fast (direct access) | Slower when a page fault requires a disk fetch |

   Advantages of virtual memory
   - Programs can be larger than available RAM.
   - Better multiprogramming — more processes fit "logically" in memory.
   - Process isolation and protection.

   Disadvantages
   - Page faults add latency (disk I/O is orders of magnitude slower than RAM).
   - Risk of thrashing if physical memory is insufficient for the active working sets.
   - Extra hardware/software complexity (MMU, page tables, TLB management).

8. **(c) Define paging and trashing in the context of OS.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

   Answer:

   - Paging — a memory management scheme that divides both physical memory (into frames) and a process's logical address space (into pages) of the same fixed size, so a process's pages can be scattered non-contiguously across available frames, eliminating external fragmentation.
   - Thrashing — a state where the system spends most of its time swapping pages in and out rather than executing processes, because the combined active working sets of all processes exceed available physical memory.

9. **What is page fault in computing systems? What does it occur?** *[BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*

   Answer: A page fault is a hardware trap raised by the MMU when a process references a page that is marked "not present" in its page table — i.e., the page is not currently loaded in physical memory.

   - On a page fault, the OS: finds a free frame (or evicts a page using a replacement algorithm), loads the required page from disk into that frame, updates the page table, and then restarts the instruction that caused the fault.
   - It occurs whenever a program accesses a page that has never been loaded yet, or one that was previously swapped out to make room for another page.

10. **Write short note on Virtual Memory and Cache memory.** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*

    Answer: (Same content as Q3 above — Virtual memory extends the illusion of large address space using disk-backed paging; Cache memory is a small, very fast SRAM layer between CPU and RAM that speeds up repeated memory access by exploiting locality of reference.)

11. **(ii) Virtual Memory এর প্রয়োজনীয়তা কি ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*

    Answer: Virtual memory is needed so that:
    - Programs larger than physical RAM can still execute, since only the actively used pages need to be resident.
    - Multiple processes can run together (multiprogramming) without each one demanding its full memory footprint be present at once.
    - Each process gets an isolated, protected address space, preventing one process from corrupting another's memory.
    - Memory allocation becomes simpler and more flexible, since pages need not be contiguous in physical memory.

12. **A system uses 3 page frames for storing process pages in main memory. It uses the Least Recently Used (LRU) page replacement policy. Assume that all the page frames are initially empty. What is the total number of page faults that will occur while processing the page reference string given below? 4, 7, 6, 1, 7, 6, 1, 2, 7, 2.** *[BPDB Assistant Engineer (CSE) 2021 compact it 817 (ET: BUET)]*

    Answer: 6 page faults.

    ```
    Ref:    4  7  6  1  7  6  1  2  7  2
    Fault:  F  F  F  F  .  .  .  F  F  .
    ```
    - After the first three distinct pages (4, 7, 6) fill the frames, page 1 causes a fault and evicts the LRU page (4). Pages 7, 6, 1 are then each reused (hits) in steps 5-7, keeping the recency order refreshed.
    - Page 2 (step 8) is new, so it faults and evicts the current LRU (7). Page 7 (step 9) is then a fault again since it was just evicted, evicting the new LRU (6). Page 2 (step 10) is a hit, since it was just loaded.

13. **Briefly explain the concept of ‘Thrashing’ in terms of OS.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 822 (ET: BUET)]*

    Answer: Thrashing is excessive paging activity where a process (or the whole system) spends more time swapping pages between RAM and disk than doing useful computation, typically caused by too many processes competing for too little physical memory relative to their working-set needs. It is fixed by giving each process enough frames for its working set, or by reducing the degree of multiprogramming.

14. **(a) What do you mean by virtual memory?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*

    Answer: Virtual memory is a memory management technique that separates a program's logical (virtual) address space from physical memory, letting the OS run a program even when it is larger than available RAM, by keeping only the currently needed pages resident and the rest on disk, brought in on demand via page faults.

15. **A system uses 8 page frames to store process pages in main memory. It uses the minimum page replacement policy. Assume that all page frames are initially blank. 64 separate pages were inserted and then the pages were inserted in reverse order. How many pages will be miss?** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*

    Answer: The exact wording is ambiguous (it is unclear whether "minimum" means Optimal replacement, and whether "inserted in reverse order" means the very same 64 pages are referenced a second time from page 64 down to page 1), so the concept is explained rather than one fixed number.

    - First pass (pages 1 to 64, forward, 8 frames): every one of the 64 references is a page fault, since each page is completely new and none of them repeats within this pass. That gives 64 faults in the first pass, ending with frames holding pages 57-64.
    - Second pass (pages 64 down to 1, reverse order): page 64 is still resident (a hit), but from page 63 downward the working set of 64 distinct pages is far larger than the 8 available frames, so almost every subsequent reference is again a fault, because a page needed now was pushed out long ago to make room for later pages. In the worst case nearly all of the remaining 63 references also fault.
    - Overall lesson: when the number of distinct pages actively cycled through (64) vastly exceeds the number of frames (8), the system is in a thrashing-like state and the fault rate approaches 100%, regardless of which replacement algorithm (FIFO, LRU or Optimal) is used — none of them can do much better when the working set simply does not fit. <!-- verify -->

16. **(খ) Virtual Memory বলতে কী বোঝায়? এর কার্যপদ্ধতি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1093 (ET: N/A)]*

    Answer: Virtual memory is a technique that gives each process the illusion of a large, private, contiguous address space, independent of how much physical RAM is actually installed.

    How it works
    - A process's address space is divided into fixed-size pages; physical memory is divided into same-sized frames.
    - A per-process page table maps virtual page numbers to physical frame numbers, with a "valid/invalid" bit marking whether the page is currently in RAM.
    - When the CPU references a page marked invalid, the MMU raises a page fault; the OS loads the page from disk into a free (or newly freed) frame, updates the page table, and resumes the instruction.
    - A page replacement algorithm (FIFO, LRU, Optimal, etc.) decides which page to evict when no free frame is available.

## Process Management & Process States (12)

1. **(b) What is process? Describe different states of a process.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*

   Answer: A process is a program in execution — it includes the program's code, its current activity (program counter, registers), and the resources (memory, open files) it is using.

   ```mermaid
   stateDiagram-v2
       [*] --> New
       New --> Ready: admitted
       Ready --> Running: scheduler dispatch
       Running --> Ready: interrupt / time slice expired
       Running --> Waiting: I/O or event wait
       Waiting --> Ready: I/O or event completed
       Running --> Terminated: exit
       Terminated --> [*]
   ```
   - New — the process is being created.
   - Ready — the process is loaded in memory, waiting only for the CPU.
   - Running — instructions are actively being executed.
   - Waiting (Blocked) — the process is waiting for an I/O operation or event to complete.
   - Terminated — the process has finished execution and is being removed.

2. **(c) Define context switch with proper example.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*

   Answer: A context switch is the process of saving the state (registers, program counter, memory maps) of the currently running process and loading the saved state of another process, so the CPU can switch from one process to another.

   - Example: Process A is running and a timer interrupt occurs (its time slice ends). The OS saves A's CPU registers and program counter into A's PCB, then loads process B's saved registers and program counter from B's PCB, and B resumes exactly where it left off.
   - Context switches are pure overhead — no useful work is done during the switch itself — so frequent switching (as with a very short time quantum) reduces overall system throughput.

3. **(খ) Process কী? বিভিন্ন ধরনের Process state এর কাজ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*

   Answer: A process is an instance of a program currently being executed, along with its associated resources (memory, CPU registers, open files).

   Process states and their role
   - New — the OS is setting up the process (allocating a PCB and initial resources).
   - Ready — the process is fully set up and only waiting for CPU time.
   - Running — the process's instructions are being executed by the CPU.
   - Waiting — the process cannot proceed until an I/O operation or event finishes.
   - Terminated — execution is complete; the OS reclaims its resources.

4. **Explain the process state.** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*

   Answer: As a process executes, it moves through a sequence of states, tracked by the OS in the process's PCB.

   - New → Ready: the process is admitted once enough memory/resources are available.
   - Ready → Running: the scheduler picks the process to run on the CPU.
   - Running → Waiting: the process requests I/O or waits for an event.
   - Waiting → Ready: the awaited event completes, so the process can run again once scheduled.
   - Running → Terminated: the process finishes or is killed.
   - Only one process can be in the Running state per CPU core at any instant; many processes can be Ready or Waiting at once.

5. **(ক) Process কী? একটি Process এর বিভিন্ন ধাপগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*

   Answer: A process is a program loaded into memory and being executed, distinct from the program itself (which is just passive code on disk).

   Stages (states) of a process: New, Ready, Running, Waiting, Terminated — the same five-state model described above, tracked and transitioned by the OS scheduler as the process runs, blocks on I/O, and eventually finishes.

6. **অথবা, (ক) Process Control Block (PCB) কী? এটি একটি Process সংক্রান্ত যে যে তথ্য রাখে সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

   Answer: A Process Control Block (PCB) is a data structure the OS maintains for every process, storing all the information needed to manage and later resume that process.

   Information stored in a PCB
   - Process ID (PID) and process state (New, Ready, Running, Waiting, Terminated).
   - Program counter — the address of the next instruction to execute.
   - CPU registers — their saved values when the process is not running.
   - CPU scheduling information — priority, pointers to scheduling queues.
   - Memory management information — base/limit registers, page tables.
   - Accounting information — CPU time used, time limits, process ID of parent.
   - I/O status information — list of open files and allocated I/O devices.

7. **Write down the name of four information stored in PCB (Process Control Block).** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*

   Answer: Four pieces of information stored in a PCB:

   - Process ID and process state.
   - Program counter (address of the next instruction).
   - CPU registers (saved values for context switching).
   - Memory management information (base/limit registers or page table pointers).

8. **Operating System এর Process state diagram অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*

   Answer:

   ```mermaid
   stateDiagram-v2
       [*] --> New
       New --> Ready
       Ready --> Running
       Running --> Ready
       Running --> Waiting
       Waiting --> Ready
       Running --> Terminated
       Terminated --> [*]
   ```
   - Running → Ready happens on a timer interrupt or preemption; Running → Waiting happens on an I/O request; Waiting → Ready happens once the I/O completes.

9. **(i) Operating System এর Process State Transition Diagram আঁকুন ও ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*

   Answer:

   ```mermaid
   stateDiagram-v2
       [*] --> New
       New --> Ready: admit
       Ready --> Running: dispatch
       Running --> Ready: interrupt
       Running --> Waiting: I/O or event wait
       Waiting --> Ready: I/O or event completion
       Running --> Terminated: exit
       Terminated --> [*]
   ```
   - `admit`: the process is loaded into memory and joins the ready queue.
   - `dispatch`: the short-term scheduler selects it to run on the CPU.
   - `interrupt`: the CPU is taken away (time slice expiry or a higher-priority process arrives), returning it to Ready.
   - `I/O or event wait`: the process cannot continue and moves to Waiting until its request is satisfied.
   - `exit`: the process finishes and is Terminated, and its resources are reclaimed.

10. **Operating System এর ক্ষেত্রে নিম্নোক্ত Process State গুলো ব্যবহার করে State Diagram অংকন করুন। [New, ready, Wait, Run, Terminated]** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040 (ET: DPI)]*

    Answer:

    ```mermaid
    stateDiagram-v2
        [*] --> New
        New --> Ready
        Ready --> Run
        Run --> Ready
        Run --> Wait
        Wait --> Ready
        Run --> Terminated
        Terminated --> [*]
    ```
    - Same five-state model: New (being created), Ready (waiting for CPU), Run (executing), Wait (blocked on I/O/event), Terminated (finished).

11. **(c) What are the difference between process and threads?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*

    Answer:

    | Point | Process | Thread |
    |---|---|---|
    | Definition | An independent program in execution | A lightweight unit of execution within a process |
    | Memory | Has its own separate address space | Shares the address space of its parent process |
    | Creation cost | Expensive (new memory space, PCB) | Cheap (shares most resources with siblings) |
    | Communication | Needs IPC (pipes, sockets, shared memory) | Can communicate directly via shared memory |
    | Crash effect | One process crashing does not affect others | One thread crashing can crash the whole process |
    | Context switch | Slower (full memory map switch) | Faster (only registers and stack switch) |

12. **(b) What are the difference between process and thread?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*

    Answer: (Same distinction as above.)

    - A process is a self-contained, independent execution unit with its own memory space; a thread is a lighter execution unit that lives inside a process and shares that process's memory and resources with its sibling threads.
    - Multiple threads within one process can run concurrently and communicate cheaply through shared variables, whereas separate processes are isolated and need explicit inter-process communication (IPC) to exchange data.

## Concurrency, Threads & Synchronization (12)

1. **Multi-threaded processing and distributed computing have become essential.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

   Answer: Multi-threaded processing lets a single program run several parts of its work concurrently within one process, sharing memory, which makes far better use of modern multi-core CPUs. Distributed computing spreads work across multiple independent machines connected by a network, letting a system scale beyond what a single machine can do and stay available even if one machine fails.

   - Together they are essential today because workloads (web services, big-data processing, real-time applications) have grown far beyond what a single-threaded program on a single machine can handle within an acceptable time.

2. **What is Multithreading programming? Why Multithreading used in programming?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 296 (ET: BIBM)]*

   Answer: Multithreading is a programming technique where a single process runs multiple threads concurrently, with all threads sharing the same memory space and resources.

   Why it is used
   - Better CPU utilisation — one thread can do I/O-bound work (waiting) while another does CPU-bound work.
   - Improved responsiveness — a GUI application stays responsive to the user while a background thread does heavy processing.
   - Resource sharing — threads of the same process share memory directly, avoiding the overhead of inter-process communication.
   - Economy — creating and switching between threads is much cheaper than creating and switching between full processes.

3. **What is Multithreading System?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*

   Answer: A multithreading system is an operating system or programming environment that allows a single process to be divided into multiple threads of execution, which run concurrently and share the process's memory and resources, improving parallelism and responsiveness compared to a strictly single-threaded system.

4. **What is the output of the following code?** *[BAERA Assistant Engineer (CSE) 2023 compact it 574 (ET: BUET)]*
   ```c
   #include <stdlib.h>
   #include <sys/types.h>
   #include <sys/wait.h>
   #include <unistd.h>
   int main(int argc, char *argv[]){
       int i;
       for(i=0;i<4;i++){
           int pid = fork();
           if(pid==0){
               printf("%d\n",i);
               exit(0);
           }
       }
       for(i=0;i<4;i++){
           wait(NULL);
       }
       return 0;
   }
   ```

   Answer: The program prints `0, 1, 2, 3`, one per line, but the exact order can vary between runs.

   - The outer loop runs 4 times. On each iteration `fork()` creates a new child process; the child gets `pid == 0` and immediately prints the current value of `i` and exits.
   - Because each child is created before `i` is incremented in that same iteration, the values printed are exactly `0, 1, 2, 3` — one per child.
   - The parent process does not print anything; it only calls `fork()` 4 times and then `wait()`s for all 4 children to finish.
   - The order `0, 1, 2, 3` is the most likely output since children tend to be scheduled soon after creation, but the OS scheduler does not strictly guarantee this order — it is possible (though less common) to see them printed out of order. <!-- verify -->

5. **অথবা, (ক) Thread এর সংজ্ঞা দিন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*

   Answer: A thread is the smallest unit of CPU execution within a process — a lightweight sub-process that has its own program counter, register set and stack, but shares the code, data and other resources of the process it belongs to with its sibling threads.

6. **Write down the thread life cycle.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*

   Answer:

   ```mermaid
   stateDiagram-v2
       [*] --> New
       New --> Runnable: start()
       Runnable --> Running: scheduler picks it
       Running --> Runnable: yield / time slice ends
       Running --> Blocked: waiting for I/O, lock or signal
       Blocked --> Runnable: event received
       Running --> Terminated: run completes
       Terminated --> [*]
   ```
   - New — the thread object is created but `start()` has not been called yet.
   - Runnable — the thread is eligible to run and waiting for the CPU.
   - Running — the thread is currently executing.
   - Blocked/Waiting — the thread is paused, waiting on I/O, a lock, or a signal from another thread.
   - Terminated (Dead) — the thread has finished executing.

7. **What is Multi-threading and multi-tasking? Difference between Multi-threading and Multi-tasking?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*

   Answer:

   - Multitasking — the OS runs multiple independent processes concurrently by rapidly switching the CPU between them.
   - Multithreading — a single process runs multiple threads concurrently, all sharing that one process's memory space.

   | Point | Multitasking | Multithreading |
   |---|---|---|
   | Unit of execution | Whole processes | Threads within one process |
   | Memory | Each process has its own address space | All threads share the same address space |
   | Communication | Needs IPC | Direct via shared memory |
   | Overhead | Higher (separate memory, context switch) | Lower (lightweight context switch) |
   | Example | Running a browser and a music player at once | A browser using separate threads for rendering, networking and UI |

8. **(c) What is thread? Give some benefits of multi-threaded programming.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 889-890 (ET: N/A)]*

   Answer: A thread is a lightweight, independently schedulable sequence of execution within a process, sharing that process's code and memory with its sibling threads.

   Benefits of multithreaded programming
   - Responsiveness — the application can keep responding to input even while some threads perform long operations.
   - Resource sharing — threads share memory, avoiding the cost of inter-process communication.
   - Economy — thread creation and context switching cost far less than for full processes.
   - Scalability — on a multi-core/multiprocessor system, different threads can run truly in parallel on different cores, increasing throughput.

9. **(d) Differentiate between thread and process.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891 (ET: N/A)]*

   Answer: (Same distinction as Q11 in Process Management above.)

   | Point | Process | Thread |
   |---|---|---|
   | Address space | Own, independent | Shared with sibling threads |
   | Creation/switch cost | Heavier | Lighter |
   | Communication | Requires IPC | Direct via shared memory |
   | Isolation | Fully isolated from other processes | Threads of the same process can affect each other |

10. **What is multitasking and multithreading? What are the advantage threads over process?** *[Bangladesh Competition Commission Programmer 2019 compact it 1060 (ET: DU)]*

    Answer: Multitasking runs several independent processes concurrently; multithreading runs several threads concurrently within a single process, sharing its memory.

    Advantages of threads over processes
    - Much faster to create and terminate, since no new address space needs to be set up.
    - Much faster context switch, since the memory map does not need to change.
    - Threads communicate directly through shared memory, with no need for IPC mechanisms.
    - Lower overall memory consumption, since threads share code and data segments instead of duplicating them.

11. **Define thread cancellation, target thread. Enumerate the different RAID level.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1106-1107 (ET: AUST)]*

    Answer:

    Thread cancellation
    - The task of terminating a thread before it has completed its normal execution. The thread being terminated is called the target thread.
    - Two forms: asynchronous cancellation (the target thread is terminated immediately) and deferred cancellation (the target thread periodically checks whether it should terminate, allowing it to clean up safely).

    RAID levels
    - RAID 0 — striping, no redundancy, best performance, no fault tolerance.
    - RAID 1 — mirroring, full duplication, tolerates one disk failure.
    - RAID 2 — bit-level striping with Hamming code error correction (rarely used commercially).
    - RAID 3 — byte-level striping with a dedicated parity disk.
    - RAID 4 — block-level striping with a dedicated parity disk.
    - RAID 5 — block-level striping with distributed parity, tolerates one disk failure.
    - RAID 6 — like RAID 5 but with double distributed parity, tolerates two disk failures.
    - RAID 10 (1+0) — a stripe of mirrors, combining RAID 1's redundancy with RAID 0's performance.


12. **Differentiate process from a thread regarding memory space allocation.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: A process is allocated an independent, isolated virtual memory address space by the operating system, whereas threads created within the same process share that common memory address space while maintaining their own private stack and register contexts.

    | Memory Component | Process Allocation | Thread Allocation |
    |---|---|---|
    | Address Space | Completely separate and isolated from other processes; memory protection enforced by MMU | Shared; all threads of a process share the same text, data, and heap segments |
    | Code / Text Segment | Separate copy loaded into process memory space | Shared among all peer threads |
    | Heap Segment | Dedicated heap per process for dynamic memory allocation | Shared heap; threads can read/write objects allocated by each other |
    | Stack Segment | Dedicated stack per process | Private stack per thread for local variables and function calls |
    | Registers & PC | Dedicated Process Control Block (PCB) state | Private Program Counter (PC) and register state stored in Thread Control Block (TCB) |
    | Memory Overhead | High overhead due to creating new page tables and address spaces | Low overhead; shares existing address space and page tables |
    | Inter-Entity Communication | Requires IPC mechanisms (pipes, message queues, shared memory) | Direct memory access via shared global variables and pointers |

## File Systems & Disk Management (7)

1. **NTFS stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*

   Answer: NTFS stands for New Technology File System — Microsoft's default file system for Windows since Windows NT, supporting large files, permissions, journaling and encryption.

2. **(খ) Unix file system এর প্রকারভেদ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 610 (ET: N/A)]*

   Answer: Unix organises files under a single-rooted hierarchical tree (`/`), and supports several file system types mounted at different points in that tree.

   Common Unix file system types
   - Regular file systems — `ext2/ext3/ext4` (Linux), `UFS` (BSD/Solaris), storing ordinary files and directories on disk.
   - Journaling file systems — `ext3/ext4`, `XFS`, `JFS` — log changes before applying them, so recovery after a crash is fast and safe.
   - Network file systems — `NFS`, letting a remote directory be mounted and used as if it were local.
   - Special/virtual file systems — `/proc` (exposes kernel and process information as files), `/dev` (device files), `tmpfs` (RAM-based, temporary).
   - Every file system type is treated uniformly through the Virtual File System (VFS) layer, which is why Unix commands work the same regardless of the underlying file system.

3. **কোন ড্রাইভে ‘My Document’ রাখা হয় এবং NTFS কী?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*

   Answer: "My Documents" is stored by default on the `C:` drive (the system/boot drive), under the user's profile folder.

   - NTFS (New Technology File System) is Microsoft's modern file system, supporting file permissions, encryption, compression, journaling (crash recovery) and files larger than 4 GB, unlike the older FAT32.

4. **A file system with 300 GB uses a file descriptor with 8 direct block address, 1 indirect block address and 1 doubly indirect block address. The size of each disk block is 128 Bytes and the size of each disk block address is 8 Bytes. The maximum possible file size in this file system.** *[BAUST Assistant Programmer 2021 compact it 917 (ET: N/A)]*

   Answer:

   Given: block size = 128 bytes, address size = 8 bytes, so one block holds `128 / 8 = 16` addresses.

   - Direct blocks: `8 × 128 = 1024` bytes.
   - Single indirect block: it points to 16 data blocks → `16 × 128 = 2048` bytes.
   - Doubly indirect block: it points to 16 indirect blocks, each pointing to 16 data blocks → `16 × 16 × 128 = 32,768` bytes.

   Maximum file size
   - `= 1024 + 2048 + 32768 = 35,840 bytes` (≈ 35 KB). <!-- verify -->

5. **(খ) Direct or Random Access File-প্রক্রিয়াকরণ চিত্রসহ বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095 (ET: N/A)]*

   Answer: A direct (random) access file lets a program read or write any record immediately, by computing its address, without reading through the records that come before it.

   ```mermaid
   flowchart LR
       A[Record key] --> B[Address calculation<br/>e.g. key x record size]
       B --> C[(Direct disk access<br/>at computed offset)]
       C --> D[Record read/written]
   ```
   - This works because disks are random-access hardware, unlike tape, which only supports sequential access.
   - Best suited for applications needing fast lookup of a specific record, such as a bank account file indexed by account number.

6. **(a) An I/O system with a simple disk gets an average 50 I/O requests per second and average time for a disk to serve an I/O request is 10ms. Calculate the utilization of I/O system.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*

   Answer:

   Given: arrival rate `λ = 50` requests/second, service time = 10 ms = 0.01 s per request, so service rate `μ = 1 / 0.01 = 100` requests/second.

   Utilisation formula
   - `Utilisation (ρ) = λ / μ`
   - `= 50 / 100 = 0.5`

   Final answer
   - The I/O system is `50%` utilised — on average, the disk is busy serving requests half of the time.

7. **Explain inode data structures in Linux OS.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220-1221 (ET: N/A)]*

   Answer: An inode (index node) is a data structure that stores all the metadata about a file in a Linux file system — everything except the file's name and its actual data.

   Information stored in an inode
   - File type (regular file, directory, symlink, etc.) and permissions (read/write/execute for owner, group, others).
   - Owner (UID) and group (GID).
   - File size, timestamps (last accessed, modified, and inode-changed).
   - Link count (how many directory entries point to this inode).
   - Pointers to the data blocks holding the file's actual content — direct, single indirect, double indirect and (on some systems) triple indirect pointers, exactly the structure used to compute maximum file size.

   - The file name itself is stored only in the directory entry, which maps a name to an inode number; this is why a "hard link" (another name pointing to the same inode) does not duplicate the file's data.

## OS Concepts & Process Management (7)


### Process States & Multithreading (3)

1. **(b) What is process? Describe different states of a process.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72-73]]*

Answer: What a process is
   - A `process` is a program in `execution`. A program is a passive file on disk; a process is the active thing the OS is running, with its own memory, registers and program counter.
   ```
      A process consists of :
           TEXT     - the program code
           DATA     - global and static variables
           HEAP     - memory allocated at run time (malloc / new)
           STACK    - function calls, parameters, local variables
           PROGRAM COUNTER and CPU registers
           PROCESS CONTROL BLOCK (PCB) - the OS's record of it
   ```
   - Two runs of the same program are `two different processes` — same code, separate memory and separate PCBs.

   The process states
   ```mermaid
   stateDiagram-v2
       [*] --> New
       New --> Ready: admitted
       Ready --> Running: dispatch
       Running --> Ready: interrupt / time slice over
       Running --> Waiting: I/O or event wait
       Waiting --> Ready: I/O or event done
       Running --> Terminated: exit
       Terminated --> [*]
   ```
   ```
      NEW        The process is being created. Its PCB is being set up
                 and it is not yet in memory.

      READY      It is in memory and ready to run, waiting only for the
                 CPU. It sits in the READY QUEUE. Many processes can be
                 ready at once.

      RUNNING    The CPU is executing its instructions. On a single-core
                 CPU only ONE process is running at a time.

      WAITING    It cannot continue until some event happens - an I/O
      (BLOCKED)  completion, user input, or a signal. It is NOT in the
                 ready queue and cannot be scheduled.

      TERMINATED It has finished or was killed. Its resources are freed
                 and its PCB is removed.
   ```

   The transitions, which are what carry the marks
   ```
      New -> Ready         ADMIT. The long-term scheduler lets it in.
      Ready -> Running     DISPATCH. The short-term scheduler picks it.
      Running -> Ready     TIMEOUT / PREEMPTION. Its time slice expired,
                           or a higher-priority process arrived. The
                           process is still able to run.
      Running -> Waiting   It ASKED for I/O or a resource, and must wait.
      Waiting -> Ready     The event finished. Note it goes to READY,
                           NOT straight to RUNNING - it must be
                           scheduled again.
      Running -> Terminated  exit() , or it was killed.
   ```
   - Key distinction: `Running -> Ready` is involuntary (process could still run); `Running -> Waiting` is voluntary (cannot run until the event completes). There is `no Waiting -> Running` edge. Systems that swap also have `Suspended-Ready`/`Suspended-Blocked` states, entered when the `medium-term scheduler` swaps a process to disk.

2. **Why is multithreading used in programming? Explain the advantages of using multithreads in software development.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 354]]*

Answer:
    Multithreading is an execution model allowing multiple lightweight execution paths (threads) within a single process to run concurrently, sharing code, data, and OS resources.

    Key Advantages of Multithreading:
    - Enhanced Responsiveness: In GUI/web applications, background operations (e.g., file upload, database sync) run on worker threads, keeping the user interface smooth and responsive.
    - Parallelism on Multi-Core CPUs: Utilizes modern multi-core hardware architectures by executing independent compute-heavy tasks simultaneously.
    - Resource Sharing & Economy: Threads share common memory space and address segments, eliminating the heavy memory overhead of spawning separate processes.
    - Low Context Switching Overhead: Thread context switching is significantly faster than process context switching since memory translation maps do not need swapping.
    - Higher Throughput: Enables web servers (e.g., Netty, Nginx, Tomcat) to handle thousands of concurrent client requests efficiently.

3. **What are the five states of a process in an operating system?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

Answer:
    The five lifecycle states of a process in an Operating System are:

    ```
    [New] ---> [Ready] <=======> [Running] ---> [Terminated]
                 ^                  |
                 |                  v
                 +----- [Waiting] <-+
    ```

    - 1. New: The initial state when a program is being loaded into memory and created as a process.
    - 2. Ready: The process is loaded in main memory and waiting in the ready queue to be assigned CPU time by the scheduler.
    - 3. Running: The process instructions are actively being executed by the CPU.
    - 4. Waiting (Blocked): The process cannot execute until an external event (such as I/O completion or signal receipt) occurs.
    - 5. Terminated: The process has finished execution, and the OS reclaims its allocated memory and resources.

### Hardware & Microprocessor Comparisons (3)

1. **Write advantages of Microcontroller over Microprocessor. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 313]]*

Answer:
    A Microcontroller integrates the CPU, RAM, ROM, timers, and I/O ports onto a single integrated circuit, whereas a Microprocessor contains only the CPU core and requires external chips.

    Advantages of Microcontroller over Microprocessor:
    - 1. Compact Footprint & Low Cost: Single-chip integration eliminates external memory and bus routing, drastically reducing manufacturing cost and PCB board size.
    - 2. Low Power Consumption: Operates on milliwatts, making it ideal for battery-powered embedded devices and IoT sensors.
    - 3. Dedicated Real-Time Control: Optimized for specific control tasks with built-in ADC, PWM, and hardware interrupt pins.
    - 4. High Reliability: Fewer external components mean lower vulnerability to electrical noise, loose connections, and hardware faults.
    - 5. Simplified Circuit Design: Minimal external support components required.

2. **Computer A has a 2 GHz processor and takes 250 picoseconds to execute a single instruction, while Computer B has a 2.5 GHz processor and takes 500 picoseconds per instruction. Which computer is faster?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 437]]*

Answer:
    Execution speed is strictly determined by the actual execution time per instruction, not raw clock frequency alone:

    - Computer A:
      - Execution Time per Instruction ($T_A$) = $250\text{ picoseconds} = 250 \times 10^{-12}\text{ seconds}$.
    - Computer B:
      - Execution Time per Instruction ($T_B$) = $500\text{ picoseconds} = 500 \times 10^{-12}\text{ seconds}$.

    Comparison:
    $$\text{Speedup Ratio} = \frac{T_B}{T_A} = \frac{500\text{ ps}}{250\text{ ps}} = 2.0$$

    Conclusion:
    - Computer A is 2 times faster than Computer B because it requires only half the time ($250\text{ ps}$ vs $500\text{ ps}$) to execute each instruction.

3. **Differentiate between 32-bit and 64-bit microprocessors. Difference between core i3, i5, i7. Please write down the configuration of the latest laptop.** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 513-514]]*

Answer:

    1. 32-bit vs 64-bit Microprocessors:
    | Feature | 32-bit Microprocessor | 64-bit Microprocessor |
    |---|---|---|
    | Memory Addressing | Can address at most $2^{32} = 4\text{ GB}$ RAM | Can theoretically address $2^{64} = 16\text{ Exabytes}$ (Practically up to TBs) |
    | Data Processing | Processes 32 bits (4 bytes) of data per clock cycle | Processes 64 bits (8 bytes) of data per clock cycle |
    | Register Width | General-purpose registers are 32 bits wide | General-purpose registers are 64 bits wide |

    2. Difference between Intel Core i3, i5, and i7:
    | Feature | Core i3 | Core i5 | Core i7 |
    |---|---|---|---|
    | Target Segment | Budget & Entry-level | Mainstream / Balanced Performance | High-end / Gaming & Professional Workstation |
    | Cores / Threads | 4 Cores / 8 Threads | 6 to 14 Cores (Performance + Efficiency cores) | 12 to 20 Cores (High multi-thread throughput) |
    | Cache Size | 6 MB to 12 MB Smart Cache | 12 MB to 24 MB Smart Cache | 24 MB to 33 MB+ Smart Cache |
    | Turbo Boost | Basic clock boost | High Turbo Boost frequency | Maximum single-core & all-core Turbo Boost |

    3. Configuration of a Modern Latest Laptop:
    - Processor: Intel Core i7 14th Gen (14700HX) / AMD Ryzen 7 8845HS / Apple M3 Pro
    - RAM: 16 GB or 32 GB DDR5 (5600 MHz)
    - Storage: 1 TB PCIe 4.0 NVMe M.2 SSD
    - Display: 15.6-inch QHD (2560x1440) 165Hz IPS / 120Hz OLED Anti-Glare
    - Graphics: NVIDIA GeForce RTX 4060 (8GB GDDR6) / Integrated Iris Xe
    - Connectivity: Wi-Fi 6E / Wi-Fi 7, Bluetooth 5.3, Thunderbolt 4 / USB-C 4.0
    - Battery & OS: 4-Cell 80Wh Li-ion battery, Windows 11 Pro (64-bit).

### Software Engineering Challenges (1)

1. **What are the major challenges faced by software engineers during software development? Explain with examples how these challenges affect the development process and how they can be mitigated.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 356]]*

Answer:
    Major Software Engineering Challenges:

    - 1. Scope Creep & Volatile Requirements:
      - Impact: Continuous unplanned feature additions cause deadline breaches and budget overruns.
      - Mitigation: Adopt Agile/Scrum methodologies with iterative sprint planning and clear change-control boards (CCB).
    - 2. Technical Debt & Legacy Code Integration:
      - Impact: Quick, poorly documented code patches increase maintenance cost and cause regression bugs.
      - Mitigation: Enforce automated CI/CD unit testing, strict peer code reviews, and regular refactoring cycles.
    - 3. Security Vulnerabilities:
      - Impact: Security flaws (SQLi, XSS, broken access) lead to data breaches and regulatory penalties.
      - Mitigation: Implement DevSecOps practices, static/dynamic code analysis (SAST/DAST), and automated dependency vulnerability scanners.
    - 4. System Scalability & Concurrency Bottlenecks:
      - Impact: Application crashes under sudden peak user traffic.
      - Mitigation: Utilize microservices architecture, horizontal container autoscaling, database connection pooling, and Redis distributed caching.

## CPU Scheduling (6)

1. **A system has three processes with the following arrival times and CPU burst times:** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

   | Process | Arrival Time (ms) | Burst Time (ms) |
   |---|---|---|
   | P1 | 0 | 5 |
   | P2 | 1 | 3 |
   | P3 | 2 | 2 |

   Using the First-Come, First-Served (FCFS) CPU scheduling algorithm calculate the average waiting time and the average turnaround time.

   Answer:

   Gantt chart (execution order is simply arrival order for FCFS)
   ```
   | P1(0-5) | P2(5-8) | P3(8-10) |
   0         5         8          10
   ```

   | Process | AT | BT | Completion Time | Turnaround Time (CT-AT) | Waiting Time (TAT-BT) |
   |---|---|---|---|---|---|
   | P1 | 0 | 5 | 5 | 5 | 0 |
   | P2 | 1 | 3 | 8 | 7 | 4 |
   | P3 | 2 | 2 | 10 | 8 | 6 |

   - Average turnaround time = (5 + 7 + 8) / 3 = 20 / 3 = 6.67 ms
   - Average waiting time = (0 + 4 + 6) / 3 = 10 / 3 = 3.33 ms

2. **(a) নিচের গুলোর Distributed-GPT control and computing এর কার্যকারিতা লিখুন: (b) Clock cycle কী? একটি প্রসেসরের clock speed 3.5 GHz বলতে কী বোঝায়? (c) নিচের সারণীটি দেখুুন:** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   | Process | Burst Time (ms) | Priority |
   |---|---|---|
   | P_1 | 15 | 1 |
   | P_2 | 2 | 1 |
   | P_3 | 4 | 3 |
   | P_4 | 2 | 4 |
   | P_5 | 8 | 2 |

   Answer:

   (b) Clock cycle
   - A clock cycle is the smallest unit of time in which the CPU completes one basic operation, timed by the processor's internal clock signal.
   - A clock speed of 3.5 GHz means the processor completes 3.5 billion clock cycles every second.

   (c) FCFS and SJF Gantt charts and average waiting/turnaround time (arrival time = 0 for all, priority values shown for reference only since this run uses SJF, not priority scheduling)

   FCFS (execution order P1, P2, P3, P4, P5 as listed)
   ```
   | P1(0-15) | P2(15-17) | P3(17-21) | P4(21-23) | P5(23-31) |
   ```
   | Process | BT | Completion | Waiting (CT-BT) |
   |---|---|---|---|
   | P1 | 15 | 15 | 0 |
   | P2 | 2 | 17 | 15 |
   | P3 | 4 | 21 | 17 |
   | P4 | 2 | 23 | 21 |
   | P5 | 8 | 31 | 23 |

   - Average waiting time (FCFS) = (0+15+17+21+23)/5 = 76/5 = 15.2 ms

   SJF (shortest burst first: P2(2), P4(2), P3(4), P5(8), P1(15))
   ```
   | P2(0-2) | P4(2-4) | P3(4-8) | P5(8-16) | P1(16-31) |
   ```
   | Process | BT | Completion | Waiting (CT-BT) |
   |---|---|---|---|
   | P2 | 2 | 2 | 0 |
   | P4 | 2 | 4 | 2 |
   | P3 | 4 | 8 | 4 |
   | P5 | 8 | 16 | 8 |
   | P1 | 15 | 31 | 16 |

   - Average waiting time (SJF) = (0+2+4+8+16)/5 = 30/5 = 6 ms
   - SJF gives a much lower average waiting time here because short jobs (P2, P4) no longer wait behind the long job P1.

3. **Consider the set of 3 processes whose arrival time and burst time are given below- If the CPU scheduling policy is round robin with time quantum=2, finds out the completion time, turnaround time, waiting time, and response time** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1447 (ET: N/A)]*

   | Process | AT | BT |
   |---|---|---|
   | P1 | 0 | 5 |
   | P2 | 1 | 4 |
   | P3 | 2 | 2 |

   Answer:

   Gantt chart (quantum = 2)
   ```
   | P1(0-2) | P2(2-4) | P3(4-6) | P1(6-8) | P2(8-10) | P3(10-11) | P1(11-12) | P2(12-13) |
   ```

   | Process | CT | TAT (CT-AT) | WT (TAT-BT) | Response Time (first run start - AT) |
   |---|---|---|---|---|
   | P1 | 12 | 12 | 7 | 0 |
   | P2 | 13 | 12 | 8 | 1 |
   | P3 | 11 | 9 | 7 | 2 |

4. **There are 3 tasks P1, P2, and P3. Apply the round-robin scheduling algorithm with quantum size-20 to schedule the tasks in a single core machine. Calculate the turnaround time for each task.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*

   | Task | Arrival time (ms) | Duration (ms) |
   |---|---|---|
   | P1 | 0 | 40 |
   | P2 | 5 | 40 |
   | P3 | 10 | 20 |

   Answer:

   Gantt chart (quantum = 20)
   ```
   | P1(0-20) | P2(20-40) | P3(40-60) | P1(60-80) | P2(80-100) |
   ```

   | Task | Completion Time | Turnaround Time (CT-AT) |
   |---|---|---|
   | P1 | 80 | 80 |
   | P2 | 100 | 95 |
   | P3 | 60 | 50 |

5. **Calculate the average waiting time.** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*

   | Process | Burst Time |
   |---|---|
   | P1 | 21 |
   | P2 | 3 |
   | P3 | 6 |

   Answer: Since no scheduling algorithm is stated, the FCFS order (P1, P2, P3) is used, since that is the default assumption when a table gives only burst times in a fixed order.

   | Process | BT | Completion Time | Waiting Time (CT-BT) |
   |---|---|---|---|
   | P1 | 21 | 21 | 0 |
   | P2 | 3 | 24 | 21 |
   | P3 | 6 | 30 | 24 |

   - Average waiting time = (0 + 21 + 24) / 3 = 45 / 3 = 15 ms
   - Note: SJF (shortest job first) would give a much better average — ordering as P2(3), P3(6), P1(21) gives waiting times 0, 3, 9, averaging just 4 ms. <!-- verify -->

6. **(খ) CPU Scheduling কী? যে যে কারণে CPU Scheduling করতে হয় সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

   Answer: CPU scheduling is the mechanism the operating system uses to decide which of the ready processes gets the CPU next, whenever the CPU becomes idle.

   Why CPU scheduling is needed
   - Multiprogramming keeps several processes in memory at once, but only one CPU (or core) can run an instruction at a time, so a decision procedure is required.
   - It maximises CPU utilisation by never leaving the CPU idle while a process is ready to run.
   - It improves throughput (jobs completed per unit time) and reduces average waiting and turnaround time.
   - It ensures fairness, so no process is starved of CPU time indefinitely.
   - It supports priority handling, letting more urgent processes (e.g., an interactive task) run ahead of less urgent ones.

## Windows & System Administration (5)

1. **How to check the IP address in the Windows Command Prompt?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

   Answer: Open Command Prompt and run:
   ```
   ipconfig
   ```
   - This shows the IPv4/IPv6 address, subnet mask and default gateway of every network adapter.
   - `ipconfig /all` gives additional details such as the MAC address and DNS servers.

2. **Assume that an office has three departments and each department has 50 to 70 employees who are using computers with Windows operating systems... (a) What is Active Directory? Do you need an Active Directory for such an office? If yes, briefly explain its use under this circumstance.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 323 (ET: BIBM)]*

   Answer: Active Directory (AD) is Microsoft's directory service that centrally stores and manages information about users, computers and other resources on a Windows network, and controls who can access what.

   Is it needed here? Yes.
   - With 150-210 employees across three departments sharing computers, Active Directory lets a single sign-on identity follow each employee to whichever computer they log into within their department.
   - It centrally manages user accounts, passwords and group policies, instead of configuring each of the ~200 machines individually.
   - It stores each user's files on the server (via roaming profiles / folder redirection), so a user gets the same files and settings from any authorised computer, exactly as described in the scenario.
   - It lets the administrator organise users into department-based Organisational Units (OUs) and apply different access rules and policies per department.

3. **Describe the booting process in windows system.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)]*

   Answer:

   ```mermaid
   flowchart TD
       A[Power on] --> B[POST - Power-On Self-Test]
       B --> C[BIOS/UEFI loads boot device]
       C --> D[Bootloader: Windows Boot Manager]
       D --> E[winload.exe loads kernel<br/>ntoskrnl.exe]
       E --> F[Kernel initialises drivers<br/>and subsystems]
       F --> G[Session Manager starts<br/>Winlogon]
       G --> H[User logs in<br/>Desktop loads]
   ```
   - POST checks hardware (RAM, keyboard, disks) before anything else runs.
   - BIOS/UEFI hands control to the boot manager on the boot disk, which locates and starts the Windows kernel.
   - The kernel loads device drivers and system services, and finally the login screen (Winlogon) appears, after which the user's desktop session starts.

4. **১৯. বর্তমানে উইন্ডোজ অপারেটিং সিস্টেম এর কত তম ভার্সন বাজারজাত করা হয়েছে?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

   Answer: As of the exam's timeframe, Windows 11 was the latest released major version (Windows follows Windows 10, then Windows 11; there is no "Windows 9"). <!-- verify -->

5. **What is main difference between Domain and Workgroup?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*

   Answer:

   | Point | Workgroup | Domain |
   |---|---|---|
   | Management | Decentralised — each computer manages its own accounts | Centralised — a domain controller manages all accounts |
   | Scale | Suited to a small number of computers (peer-to-peer) | Suited to large networks (hundreds/thousands of computers) |
   | Login | Separate account needed on every computer | Single sign-on works across every domain computer |
   | Security policy | Set individually per machine | Set centrally and applied to all machines via Group Policy |
   | Administration | No central admin required | Requires a Windows Server running Active Directory |

## Process Synchronization & Concurrency (4)

1. **Two independent applications running concurrently attempt to update the same file located at the same file location. Both applications may read and modify the file at nearly the same time, creating a possibility of race conditions, lost updates, or inconsistent data. What type of consistency problem can occur in this situation, and which synchronization technique(s) should be used to ensure that only one application can safely update the file at a time? Explain the mechanism and justify the most appropriate solution.** *[BSCCPL AME 21-08-2026 (BUET)]*

   Answer: This is a classic race condition, specifically a lost-update problem, since two processes can read the same old value and each write back their own update, silently discarding one of them.

   Recommended technique: mutual exclusion using a lock (mutex) or a semaphore around the file's critical section.

   Mechanism
   - Before touching the file, a process must acquire a lock associated with that file.
   - If the lock is already held by the other process, the requesting process blocks (waits) instead of proceeding.
   - The holding process reads, modifies and writes the file, then releases the lock.
   - The waiting process then acquires the lock and repeats the same sequence, now working with the up-to-date file content.

   Why this is the most appropriate solution
   - It directly enforces mutual exclusion, the exact property needed: only one process can be inside the critical section (the read-modify-write sequence) at any time.
   - File-locking APIs (`flock` on Linux, file locks on Windows) implement exactly this at the operating-system level, so no application-level workaround is needed.
   - A semaphore initialised to 1 (a binary semaphore/mutex) is the standard primitive: `wait(S)` before accessing the file, `signal(S)` after finishing.

2. **What is Semaphore? How would you improve performance when using semaphores?** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 504 (ET: N/A)]*

   Answer: A semaphore is an integer variable, accessed only through the atomic operations `wait()` (P, decrement) and `signal()` (V, increment), used to control access to a shared resource among multiple processes/threads.

   - Binary semaphore (0 or 1) — behaves like a mutex lock, used for mutual exclusion.
   - Counting semaphore — can take any non-negative value, used to manage a resource with several identical instances (e.g., a pool of 5 printers).

   Improving performance when using semaphores
   - Keep the critical section as short as possible, so processes spend minimal time waiting.
   - Avoid busy-waiting (spinlocks) where possible; use a blocking semaphore that suspends the waiting process instead of looping and wasting CPU cycles.
   - Use fine-grained locking (a separate semaphore per resource) instead of one large semaphore for everything, so unrelated operations do not block each other unnecessarily.
   - Order lock acquisition consistently across the program to avoid deadlock, which otherwise wastes far more time than the locking itself.

3. **(গ) Process Synchronization এর ক্ষেত্রে Race condition ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

   Answer: A race condition occurs when two or more processes/threads access and manipulate shared data concurrently, and the final outcome depends on the unpredictable order (timing) in which their instructions execute.

   Example
   - Two processes both execute `count = count + 1` on a shared variable `count = 5`.
   - Both read `count` as 5 before either writes back, so both compute 6 and write 6 — one increment is lost, and the final value should have been 7.
   - Solution: protect the shared variable's read-modify-write sequence as a critical section using a mutex or semaphore, so only one process executes it at a time.

4. **(ক) Critical Section Problem কী? ইহা কীভাবে সমাধান করা যায়?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*

   Answer: The critical section problem is the challenge of designing a protocol that lets multiple concurrent processes safely access a shared resource, so that at most one process executes its "critical section" (the code that touches the shared resource) at any time.

   A correct solution must satisfy three requirements
   - Mutual exclusion — no two processes execute in their critical section at the same time.
   - Progress — if no process is in its critical section, one of the processes waiting to enter must eventually be allowed in, and this decision cannot be postponed indefinitely.
   - Bounded waiting — there is a limit on how many times other processes are allowed to enter their critical section after a process has requested entry and before its request is granted, so no process starves.

   Solutions
   - Software: Peterson's algorithm (two processes, using turn and flag variables).
   - Hardware: atomic instructions such as `Test-and-Set` or `Compare-and-Swap`.
   - OS-provided: mutex locks and semaphores, which are the standard, practical solution used in real systems.

## Deadlock & Concurrency Control (2)

1. **Describe three basic techniques that exist to control deadlocks in databases. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 312-313]]*

Answer:
    A Deadlock is a situation where two or more concurrent transactions are in a simultaneous circular wait, each holding a lock on a data item that the other requires.

    Three Primary Techniques to Control Deadlocks:
    - 1. Deadlock Prevention (Timestamp Schemes):
      - Enforces protocols before transaction execution so a deadlock state can never occur.
      - Wait-Die Scheme (Non-preemptive): If an older transaction requests a resource held by a younger one, it waits; if a younger transaction requests a resource from an older one, the younger transaction dies (rolls back).
      - Wound-Wait Scheme (Preemptive): If an older transaction requests a resource from a younger one, the older transaction preempts ("wounds") the younger one; if younger requests from older, younger waits.
    - 2. Deadlock Detection:
      - Allows deadlocks to occur, periodically constructing a directed Wait-For Graph (WFG) where vertices represent active transactions and edges represent lock requests.
      - A cycle in the Wait-For Graph indicates a deadlock.
    - 3. Deadlock Recovery:
      - Once a cycle is detected, the DBMS initiates recovery by selecting a victim transaction (based on lowest rollback cost/work done), rolling it back to a previous checkpoint, and releasing its held locks to let others proceed.

2. **What are the four necessary conditions for a deadlock to occur?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

Answer:
    According to Coffman (1971), a deadlock can occur if and only if all four of the following conditions hold simultaneously in a system:

    - 1. Mutual Exclusion: At least one resource must be held in a non-shareable mode (only one process can use the resource at any given time).
    - 2. Hold and Wait: A process must currently be holding at least one resource and simultaneously waiting to acquire additional resources held by other processes.
    - 3. No Preemption: Resources cannot be forcibly confiscated from a process; a resource can only be released voluntarily by the holding process after it completes its task.
    - 4. Circular Wait: A closed chain of processes $\{P_0, P_1, \dots, P_n\}$ exists such that $P_0$ is waiting for a resource held by $P_1$, $P_1$ is waiting for $P_2$, and $P_n$ is waiting for a resource held by $P_0$.

## Linux, Shell & System Commands (1)

1. **Answer the following Linux Command.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5\*8=40 [bitbox it book 386]]*

   Answer: The exact command list was not printed with the question, so the most commonly asked basic Linux commands are covered.

   | Command | Purpose |
   |---|---|
   | `ls` | List files and directories in the current location |
   | `pwd` | Print the current working directory |
   | `cd <dir>` | Change directory |
   | `mkdir <dir>` | Create a new directory |
   | `rm <file>` | Remove a file (`rm -r` for a directory) |
   | `cp <src> <dst>` | Copy a file or directory |
   | `mv <src> <dst>` | Move or rename a file |
   | `cat <file>` | Display file contents |
   | `chmod <mode> <file>` | Change file permissions |
   | `grep <pattern> <file>` | Search text inside a file |
   | `ps` | List running processes |
   | `kill <pid>` | Terminate a process by its process ID |

   - These commands cover the everyday file, directory, permission and process management tasks a Linux system administrator is expected to know.
