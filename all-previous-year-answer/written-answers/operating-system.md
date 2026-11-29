<!-- TOC START -->
**Table of Contents** — 15 subtopics · 220 questions

- [Linux / Unix Commands & Administration (53)](#linux--unix-commands--administration-53)
- [CPU Scheduling Algorithms (27)](#cpu-scheduling-algorithms-27)
- [OS Concepts & System Software (25)](#os-concepts--system-software-25)
- [Deadlock & Resource Allocation (24)](#deadlock--resource-allocation-24)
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
- [Windows & System Administration (6)](#windows--system-administration-6)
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

   Owner, group and others
   ![Linux architecture with the kernel above the hardware and the shell and utilities above the kernel](images/linux-architecture.webp)

   *Linux grants file permissions to exactly three classes: the **user (owner)**, the **group**, and **others**. `ls -l` shows them as the nine characters after the file type — `rwxr-x---` — in that order. (Diagram: GeeksforGeeks, "Architecture of Linux Operating System".)*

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

   Where the shell sits
   ![The Linux architecture in layers: hardware, kernel, shell and utilities, and user applications](images/linux-architecture.webp)

   ***Bash** (Bourne Again SHell) is the default **shell** on most Linux systems — the command interpreter that reads what you type, asks the kernel to do it, and prints the result. It is both an interactive prompt and a scripting language, and the diagram shows exactly where it sits: between the user and the kernel. (Diagram: GeeksforGeeks, "Architecture of Linux Operating System".)*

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

   Answer:

   **(a) Search for a word or pattern in a text file**
   ```bash
      grep "word" file.txt              # basic search
      grep -i "word" file.txt           # ignore upper/lower case
      grep -n "word" file.txt           # show line numbers
      grep -c "word" file.txt           # just COUNT the matches
      grep -v "word" file.txt           # INVERT - lines NOT containing it
      grep -r "word" /home/user/        # search recursively in a folder
      grep -w "cat" file.txt            # whole WORD only, not "category"
   ```
   ```
      $ grep -n "error" server.log
      42:2026-01-10 ERROR connection refused
      97:2026-01-10 error timeout on port 80
   ```
   - `grep` = **G**lobally search a **R**egular **E**xpression and **P**rint. The name comes from the old `ed` editor command `g/re/p`.

   **(b) Change the ownership of a file or directory**
   ```bash
      sudo chown rahim file.txt              # change the OWNER
      sudo chown rahim:accounts file.txt     # owner AND group together
      sudo chown :accounts file.txt          # only the GROUP (note the colon)
      sudo chown -R rahim:accounts /var/www  # recursively, whole tree
   ```
   ```
      $ ls -l file.txt
      -rw-r--r--  1 rahim accounts 2048 Jan 10 10:30 file.txt
                    ^^^^^ ^^^^^^^^
                    owner  group
   ```
   - Only **root** (or a user with `sudo`) may give a file away to someone else. An ordinary user cannot change ownership even of their own file, because that could be used to escape disk quotas.

   **(c) Terminate a running process**
   ```bash
      ps aux | grep firefox        # find the process ID (PID)
      kill 1234                    # ask it politely (SIGTERM, signal 15)
      kill -9 1234                 # FORCE it (SIGKILL, signal 9)
      killall firefox              # kill every process with that NAME
      pkill -f "python script.py"  # kill by matching the full command line
   ```
   ```
      kill     sends SIGTERM - the process can clean up and exit nicely
      kill -9  sends SIGKILL - the kernel kills it instantly; it gets
               NO chance to save anything

      Always try plain kill FIRST. Use -9 only if that fails.
   ```

   **(d) Display the first 10 lines of a text file**
   ```bash
      head file.txt                # first 10 lines - 10 is the default
      head -10 file.txt            # the same, stated explicitly
      head -n 10 file.txt          # the portable form
      head -5 file.txt             # first 5 lines
      head -c 100 file.txt         # first 100 BYTES instead of lines
   ```
   - The opposite command is `tail`:
   ```bash
      tail file.txt                # LAST 10 lines
      tail -f server.log           # FOLLOW - keep printing as the file grows
   ```

   Points to note
   - `head` and `tail` are most useful **piped together** with other commands: `head -10 data.txt | wc -w` counts the words in the first ten lines.
   - `kill` does not always kill. It sends a **signal**; a well-written program catches `SIGTERM`, saves its work and exits. Only `SIGKILL (-9)` cannot be caught.

49. **Explain what the command chmod 750 means in terms of permissions.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

   Answer: `chmod 750` sets the permissions to **`rwxr-x---`** — full access for the owner, read and execute for the group, and **nothing at all** for everybody else.

   Breaking the three digits down
   ```
      chmod  7 5 0  filename
             | | |
             | | +--- OTHERS : 0
             | +----- GROUP  : 5
             +------- OWNER  : 7
   ```

   The octal values
   ```
      r (read)    = 4
      w (write)   = 2
      x (execute) = 1

      7 = 4 + 2 + 1  =  rwx
      5 = 4 + 0 + 1  =  r-x
      0 = 0 + 0 + 0  =  ---
   ```

   | Class | Digit | Permission | What they can do |
   |---|---|---|---|
   | **Owner (user)** | **7** | `rwx` | Read, modify and run the file |
   | **Group** | **5** | `r-x` | Read and run it, but **not change** it |
   | **Others** | **0** | `---` | **Nothing** — cannot even read it |

   What `ls -l` shows afterwards
   ```
      $ chmod 750 report.sh
      $ ls -l report.sh
      -rwxr-x---  1 rahim accounts 2048 Jan 10 10:30 report.sh
       ^^^ ^^^ ^^^
       |   |   +--- others : ---  (nothing)
       |   +------- group  : r-x
       +----------- owner  : rwx
      ^
      file type : - ordinary file, d directory, l symbolic link
   ```

   When 750 is the right choice
   - A **team script**: the owner maintains it, the team may run it, and nobody outside the team can even look at it. This is the standard permission for scripts holding business logic that should not be public.

   What the bits mean on a **directory** — different and important
   ```
      On a DIRECTORY the three bits mean:

         r = list the names inside it
         w = create or delete files inside it
         x = ENTER it (cd into it) and access files by name

      So 750 on a directory means:
         owner  : can list, create, delete and enter
         group  : can list and enter, but NOT create or delete
         others : cannot even cd into it
   ```

   Common modes worth memorising

   | Mode | Symbolic | Typical use |
   |---|---|---|
   | **777** | `rwxrwxrwx` | Everyone can do everything — **a security risk, avoid it** |
   | **755** | `rwxr-xr-x` | Public script or web directory — all may run, only owner may edit |
   | **750** | `rwxr-x---` | Team-only script |
   | **700** | `rwx------` | Completely private |
   | **644** | `rw-r--r--` | Ordinary document — all may read, only owner may write |
   | **600** | `rw-------` | Private file, e.g. an SSH private key |

   Points to note
   - The same thing can be written symbolically: `chmod u=rwx,g=rx,o= filename`. The numeric form is shorter, which is why it is used more.
   - **Never use 777.** It lets any user on the system modify or replace your file, and on a web server it is a classic route to a site being defaced.

   The three classes of user
   ![The layered architecture of Linux: hardware at the base, then the kernel, then the shell and system utilities, with user applications on top](images/linux-architecture.webp)

   *`chmod 750` sets permissions in three octal digits, one per class: **owner 7 = rwx**, **group 5 = r-x**, **others 0 = ---**. Each digit is the sum of read 4, write 2 and execute 1. So the owner may read, write and run the file; the group may read and run it; everyone else is shut out entirely. (Diagram: GeeksforGeeks, "Architecture of Linux Operating System".)*

50. **Write the Linux command to set owner permission to r-w-x, group permission to r-x, and others to no permission.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

   Answer: The required permissions are **owner `rwx`, group `r-x`, others `---`**, which is numerically **750**.
   ```bash
      chmod 750 filename
   ```

   How the number is worked out
   ```
      r = 4 ,  w = 2 ,  x = 1

      OWNER  : r-w-x  =  4 + 2 + 1  =  7
      GROUP  : r - x  =  4 + 0 + 1  =  5
      OTHERS : no permission        =  0

      ->  chmod 750 filename
   ```

   | Class | Required | Octal digit |
   |---|---|---|
   | **Owner** | read, write, execute | **7** |
   | **Group** | read, execute | **5** |
   | **Others** | nothing | **0** |

   The same thing in symbolic form
   ```bash
      chmod u=rwx,g=rx,o= filename
   ```
   ```
      u = user (owner) ,  g = group ,  o = others ,  a = all
      =  sets exactly these permissions
      +  adds , - removes
   ```

   Verifying the result
   ```
      $ chmod 750 filename
      $ ls -l filename
      -rwxr-x---  1 rahim accounts 2048 Jan 10 10:30 filename
       ^^^ ^^^ ^^^
       |   |   +--- others : ---
       |   +------- group  : r-x
       +----------- owner  : rwx
   ```

   Applying it to a whole directory tree
   ```bash
      chmod -R 750 myfolder        # -R = recursive, everything inside too
   ```

   Points to note
   - Write the three digits in the fixed order **owner, group, others**. Reversing them is the usual mistake — `chmod 057` would give *others* full access and the owner almost none.
   - On a **directory**, `x` does not mean "run"; it means "enter" (`cd` into it). A directory with `r` but no `x` lets you see the names inside but not open any of them.

51. **What is the function/meaning of the command chown root:admin filename.sh?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

   Answer: `chown root:admin filename.sh` changes the **owner** of `filename.sh` to the user **root** and its **group** to **admin**, in a single operation.

   Reading the command
   ```
      chown   root  :  admin   filename.sh
        |       |       |          |
        |       |       |          +--- the file to change
        |       |       +-------------- the new GROUP
        |       +---------------------- the new OWNER (user)
        +------------------------------ "change owner"
   ```

   Before and after
   ```
      $ ls -l filename.sh
      -rwxr-xr--  1  rahim  staff  512  Jan 10 10:30  filename.sh
                     ^^^^^  ^^^^^
                     owner  group

      $ sudo chown root:admin filename.sh

      $ ls -l filename.sh
      -rwxr-xr--  1  root   admin  512  Jan 10 10:30  filename.sh
                     ^^^^   ^^^^^
                     owner  group
   ```

   The variations of the same command

   | Command | Effect |
   |---|---|
   | `chown root file` | Change **owner only** |
   | `chown :admin file` | Change **group only** (note the leading colon) |
   | `chown root:admin file` | Change **both** at once |
   | `chown root: file` | Change the owner, and set the group to root's **default group** |
   | `chown -R root:admin dir/` | **Recursive** — the directory and everything inside it |
   | `chown --reference=a.txt b.txt` | Copy a.txt's owner and group onto b.txt |

   Who is allowed to run it
   - **Only `root`, or a user running it through `sudo`.** An ordinary user cannot give a file away, even one they own — otherwise disk quotas could be dodged by handing large files to someone else.

   Why this particular command is used
   - Setting the owner to **root** means only the system administrator can modify the script.
   - Setting the group to **admin** means everyone in the admin group can still read and run it, if the permission bits allow.
   - Together with `chmod 750`, this is the standard way to lock down an administrative script: root owns and edits it, admins run it, nobody else can touch it.

   Points to note
   - **`chown` changes WHO owns the file; `chmod` changes WHAT they are allowed to do.** The two are always used together, and confusing them is a common exam error.
   - A related command is **`chgrp admin filename.sh`**, which changes only the group. `chown :admin` does exactly the same thing.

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

   Answer: `chmod 755 script.sh` sets the permissions to **`rwxr-xr-x`** — the owner can read, write and execute the script, while the group and everyone else can read and execute it but **not modify** it.

   Breaking the digits down
   ```
      chmod  7 5 5  script.sh
             | | |
             | | +--- OTHERS : 5 = r-x
             | +----- GROUP  : 5 = r-x
             +------- OWNER  : 7 = rwx

      r = 4 , w = 2 , x = 1

      7 = 4+2+1 = rwx
      5 = 4+0+1 = r-x
   ```

   | Class | Digit | Permission | What they may do |
   |---|---|---|---|
   | **Owner** | 7 | `rwx` | Read, **edit**, and run the script |
   | **Group** | 5 | `r-x` | Read and run it — cannot edit |
   | **Others** | 5 | `r-x` | Read and run it — cannot edit |

   **The administrative activity being performed**
   - The command **makes the script executable by everyone while keeping write access to the owner alone**.
   - In practice this is the step an administrator takes to **deploy a script for general use**: any user on the system can now run `./script.sh`, but only the owner can change what it does.

   Before and after
   ```
      $ ls -l script.sh
      -rw-r--r--  1 rahim staff 1024 Jan 10 10:30 script.sh
       ^^^^^^^^^   not executable - running it gives "Permission denied"

      $ chmod 755 script.sh

      $ ls -l script.sh
      -rwxr-xr-x  1 rahim staff 1024 Jan 10 10:30 script.sh
       ^^^^^^^^^   now executable by everyone

      $ ./script.sh
      (it runs)
   ```

   Why 755 and not 777
   ```
      755 = rwxr-xr-x    others can RUN it, but not CHANGE it     SAFE
      777 = rwxrwxrwx    ANY user can rewrite the script          DANGEROUS

      With 777, any user could replace the script's contents with
      malicious commands, which would then run with the privileges
      of whoever executes it. 755 is the correct deployment mode.
   ```

   Points to note
   - **755 is the standard permission for executable scripts and for web directories**; **644** (`rw-r--r--`) is the standard for ordinary data files, which should never be executable.
   - A quick alternative when you only want to add the execute bit without disturbing the rest is `chmod +x script.sh`. The numeric form is used when you want to set all nine bits explicitly.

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

   What CPU scheduling is
   ![CPU scheduling algorithms and the rule each one uses to choose the next process to run](images/cpu-scheduling-gfg.png)

   *CPU scheduling is the OS deciding **which ready process gets the processor next**. It exists because processes alternate between CPU bursts and I/O waits, and leaving the CPU idle during a wait would waste most of its capacity. (Diagram: GeeksforGeeks, "CPU Scheduling in Operating Systems".)*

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

   What each algorithm chooses
   ![The main CPU scheduling algorithms and the rule each uses to select the next process](images/cpu-scheduling-gfg.png)

   *Note the quantum trade-off in round robin: too **large** and RR degenerates into FCFS; too **small** and the CPU spends its time switching rather than working. (Diagram: GeeksforGeeks, "CPU Scheduling in Operating Systems".)*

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
    ```
          +-----+   long-term scheduler    +-------+
          | NEW |------------------------->| READY |<-----------------+
          +-----+   (admission)            +-------+                  |
                                            |     ^                   |
                 short-term scheduler       |     | quantum expires   | I/O
                 (dispatch)                 v     |                   | completes
                                          +-----------+               |
                                          |  RUNNING  |               |
                                          +-----------+               |
                                            |       |                 |
                                       exit |       | I/O request     |
                                            v       v                 |
                                   +------------+  +-----------+      |
                                   | TERMINATED |  |  WAITING  |------+
                                   +------------+  +-----------+
                                          ^              |
             medium-term scheduler        | swap in      | swap out
             (the SWAPPER)                |              v
                                   +------------------+  +---------------------+
                                   | SUSPENDED READY  |  | SUSPENDED WAITING   |
                                   +------------------+  +---------------------+

          Which scheduler causes which arrow:

             LONG-TERM   : NEW -> READY            (how many jobs are admitted)
             SHORT-TERM  : READY -> RUNNING        (who runs next, right now)
             MEDIUM-TERM : READY/WAITING <-> SUSPENDED   (swapping)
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

   Where scheduling happens
   ![An operating system's job, ready and device queues with processes migrating between them under the control of the schedulers](images/scheduling-queues.webp)

   *The scheduling **criteria** to list: CPU utilisation and throughput (maximise), turnaround time, waiting time and response time (minimise), plus fairness and the absence of starvation. (Diagram: GeeksforGeeks, "Process Schedulers in Operating System".)*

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

   The scheduling algorithms side by side
   ![CPU scheduling algorithms compared — first come first served, shortest job first, priority scheduling and round robin — each shown with how it picks the next process from the ready queue](images/cpu-scheduling-gfg.png)

   ***FCFS** — strictly in arrival order; simple but suffers the **convoy effect**, one long job delaying everybody. **SJF** — shortest burst first; gives the minimum possible average waiting time but can starve long jobs and needs burst times known in advance. **Round Robin** — each process gets one **time quantum** and then goes to the back of the queue; fair and responsive, which is why interactive systems use it, at the cost of context-switch overhead. (Diagram: GeeksforGeeks, "CPU Scheduling in Operating Systems".)*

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

   The families of scheduling
   ![CPU scheduling algorithms including FCFS, SJF, priority and round robin, with their selection criteria](images/cpu-scheduling-gfg.png)

   *Scheduling is **non-preemptive** when a running process keeps the CPU until it blocks or finishes (FCFS, SJF), and **preemptive** when the OS can take the CPU away (Round Robin, SRTF, preemptive priority). Preemption is what makes a system responsive. (Diagram: GeeksforGeeks, "CPU Scheduling in Operating Systems".)*

   ![The scheduling queues of an operating system: the job queue, the ready queue and the device queues, with processes moving between them](images/scheduling-queues.webp)

   *Three schedulers operate on those queues: the **long-term** scheduler admits jobs, the **short-term** scheduler picks the next process for the CPU, and the **medium-term** scheduler swaps processes out when memory is tight. (Diagram: GeeksforGeeks, "Process Schedulers in Operating System".)*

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

## OS Concepts & System Software (25)

1. **Difference Between Firmware and OS.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

   Answer: Both are software, but `firmware` is the small permanent program built into a hardware device, while the `operating system` is the large program that runs the whole computer.

   | Point | Firmware | Operating System |
   |---|---|---|
   | What it is | Software **permanently written into a hardware chip** | The main software that manages the whole computer |
   | Where it is stored | `ROM` / flash chip on the device itself | Hard disk or SSD |
   | Size | Very small — kilobytes to a few megabytes | Very large — gigabytes |
   | Job | Controls **one specific device** | Manages **all** hardware and software |
   | Who it talks to | The hardware directly | Hardware (through drivers) and the user |
   | Changing it | Rarely — needs a "firmware update" / flashing | Updated often |
   | Runs when | Immediately at power-on, **before** the OS | After firmware hands over control |
   | Can the device work without it? | **No** | A simple device can; a computer cannot do much |
   | Examples | `BIOS`/`UEFI`, router firmware, TV remote, washing machine controller, SSD controller | Windows, Linux, macOS, Android, iOS |

   How they work together
   ```
      Power on
         |
         v
      FIRMWARE (BIOS/UEFI on the motherboard)
         - tests the hardware (POST)
         - finds the boot device
         |
         v
      OPERATING SYSTEM (Windows / Linux) loads from disk
         - takes over all hardware
         - runs your applications
   ```

   The simplest way to think about it
   - Firmware is the **"instinct"** of a device — fixed, small, always there, and it knows only that one device.
   - The operating system is the **"manager"** — big, replaceable, and it coordinates everything.

   Points to note
   - A washing machine, a TV remote and a calculator have **firmware but no operating system**. A smartphone has **both** — firmware in its chips, plus Android or iOS on top.
   - Firmware is often called the bridge between hardware and software, because it is the only software that is physically part of the hardware.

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

   Answer: On a uniprocessor system only **one** process can actually use the CPU at any instant. Multiprogramming works by making sure that whenever the running process **stops to wait for I/O**, the CPU immediately picks up another process instead of sitting idle.

   The key idea — I/O is enormously slower than the CPU
   ```
      One CPU instruction : about 1 nanosecond
      One disk read       : about 10 milliseconds

      A disk read takes roughly 10,000,000 times longer.

      So while one process waits for the disk, the CPU could
      have run MILLIONS of instructions for somebody else.
   ```

   How it is achieved — step by step
   ```
      1. Several programs are loaded into main memory together
      2. The CPU starts running Process A
      3. Process A asks for input from the disk  ->  it must WAIT
      4. The OS immediately saves A's state (CONTEXT SWITCH)
         and gives the CPU to Process B
      5. B runs until it too needs I/O, or finishes
      6. When A's disk read completes, A returns to the READY queue
      7. The cycle repeats
   ```

   Without and with multiprogramming
   ```
      WITHOUT (single programming):

         A runs |-------- A waits for I/O --------| A runs |
         CPU:   [ busy ] [       IDLE, wasted     ] [ busy ]

      WITH multiprogramming:

         A runs |-------- A waits for I/O --------| A runs |
         B:              [ B runs ] [ B waits ]
         C:                         [ C runs  ]
         CPU:   [ busy ] [  busy  ] [  busy   ] [ busy ]
   ```

   What the operating system must provide for this to work

   | Requirement | Why |
   |---|---|
   | **Memory management** | Several programs must sit in memory at once, each protected from the others |
   | **CPU scheduling** | Something must decide *which* ready process runs next |
   | **Context switching** | The CPU's registers and program counter must be saved and restored |
   | **Interrupt handling** | The I/O device must be able to signal that it has finished |
   | **Protection** | One program must not be able to read or damage another's memory |

   Points to note
   - Multiprogramming gives **no true parallelism** on a uniprocessor — only one process executes at a time. What it removes is **idle CPU time**, which raises `throughput` and CPU utilisation.
   - It is different from **multitasking**: multiprogramming switches when a process *blocks* for I/O; multitasking switches on a **time slice** so that interactive users get fast response.

   Multiprogramming on one CPU
   ![Job, ready and device queues with processes moving between them as the CPU switches to whichever process is ready](images/scheduling-queues.webp)

   *A uniprocessor runs **one** instruction stream, so multiprogramming is an illusion created by switching: whenever the running process blocks for I/O, the OS gives the CPU to another ready process. Because I/O is thousands of times slower than the CPU, this keeps the processor busy almost all the time. (Diagram: GeeksforGeeks, "Process Schedulers in Operating System".)*

4. **Write the difference between shell and kernel?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*

   Answer: The `kernel` is the **core** of the operating system that talks directly to the hardware; the `shell` is the **outer layer** that lets a user type commands and have them carried out.

   | Point | Shell | Kernel |
   |---|---|---|
   | What it is | A **command interpreter** — the user interface to the OS | The **core** of the operating system |
   | Position | Outer layer, between the user and the kernel | Innermost layer, between the OS and the hardware |
   | Mode it runs in | **User mode** | **Kernel mode** (privileged) |
   | Main job | Takes the user's command, interprets it, asks the kernel to do it | Manages CPU, memory, devices, files and processes |
   | Hardware access | **No direct access** — must go through the kernel | **Direct access** |
   | Can it be replaced? | **Yes** — bash, zsh, fish, PowerShell | **No** — replacing it means changing the OS |
   | How many can run? | Many at once | **One** per running system |
   | Examples | `bash`, `sh`, `ksh`, `csh`, `zsh`, Command Prompt, PowerShell | Linux kernel, Windows NT kernel, XNU (macOS) |

   How a command travels
   ```
      You type :  ls -l

         +----------------------------------+
         |            USER                  |
         +----------------------------------+
                      |  types the command
                      v
         +----------------------------------+
         |   SHELL  (bash)                  |   interprets it,
         |   - parses "ls" and the flag "-l"|   finds the program
         +----------------------------------+
                      |  system call
                      v
         +----------------------------------+
         |   KERNEL                         |   actually reads the
         |   - opens the directory          |   directory from disk
         |   - reads the file entries       |
         +----------------------------------+
                      |
                      v
         +----------------------------------+
         |   HARDWARE  (disk)               |
         +----------------------------------+

      The result travels back up the same path and the shell
      prints it on your screen.
   ```

   Points to note
   - The simplest one-line answer: **the shell is the interface, the kernel is the engine**. The shell cannot do anything by itself — every real action is a `system call` into the kernel.
   - A shell is an ordinary program in user mode. If it crashes you just open another one; if the **kernel** crashes the whole machine stops (a kernel panic or blue screen).

5. **DOS কী? অপারেটিং সিস্টেমের কাজ ও প্রকারভেদ ব্যাখ্যা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 407 (ET: N/A)]*

   Answer: `DOS` মানে **Disk Operating System** — একটি পুরোনো, একক-ব্যবহারকারী, একক-কাজের অপারেটিং সিস্টেম যেখানে সব কাজ **কমান্ড টাইপ করে** করতে হতো।

   DOS সম্পর্কে
   - নামের অর্থ — যে অপারেটিং সিস্টেম **ডিস্ক** (ফ্লপি/হার্ড ডিস্ক) থেকে চালু হয় ও ডিস্কের ফাইল ব্যবস্থাপনা করে।
   - সবচেয়ে পরিচিত সংস্করণ **MS-DOS** (Microsoft, ১৯৮১) — প্রথম IBM PC-তে ব্যবহৃত হয়।
   - এতে কোনো **গ্রাফিক্যাল ইন্টারফেস (GUI)** ছিল না, শুধু `C:\>` প্রম্পটে কমান্ড লিখতে হতো।
   - একবারে **একটিমাত্র প্রোগ্রাম** চলত (single-tasking) এবং **একজন ব্যবহারকারী** (single-user)।
   ```
      C:\> DIR          - ফাইলের তালিকা দেখায়
      C:\> COPY a.txt b.txt   - ফাইল কপি
      C:\> DEL a.txt    - ফাইল মুছে ফেলা
      C:\> MD newdir    - নতুন ফোল্ডার তৈরি
      C:\> CD newdir    - ফোল্ডারে ঢোকা
      C:\> FORMAT A:    - ডিস্ক ফরম্যাট
   ```

   **অপারেটিং সিস্টেমের কাজ**

   | কাজ | কী করে |
   |---|---|
   | **প্রসেস ব্যবস্থাপনা** | প্রোগ্রাম চালু করা, থামানো, CPU বণ্টন করা (scheduling) |
   | **মেমরি ব্যবস্থাপনা** | কোন প্রোগ্রাম কতটুকু RAM পাবে তা ঠিক করা ও ফেরত নেওয়া |
   | **ফাইল ব্যবস্থাপনা** | ফাইল তৈরি, সংরক্ষণ, মুছে ফেলা, ফোল্ডার কাঠামো রাখা |
   | **ডিভাইস ব্যবস্থাপনা** | কীবোর্ড, মাউস, প্রিন্টার, ডিস্ক নিয়ন্ত্রণ (ড্রাইভারের মাধ্যমে) |
   | **নিরাপত্তা ও সুরক্ষা** | পাসওয়ার্ড, অনুমতি, এক প্রোগ্রামকে অন্যের মেমরি স্পর্শ করতে না দেওয়া |
   | **ব্যবহারকারী ইন্টারফেস** | CLI বা GUI দিয়ে ব্যবহারকারীর সাথে যোগাযোগ |
   | **হিসাব রাখা (job accounting)** | কোন ব্যবহারকারী কতটুকু সম্পদ ব্যবহার করল তার হিসাব |

   **অপারেটিং সিস্টেমের প্রকারভেদ**

   | প্রকার | বৈশিষ্ট্য | উদাহরণ |
   |---|---|---|
   | **ব্যাচ (Batch)** | একই ধরনের কাজ একসাথে জমিয়ে পরপর চালানো, ব্যবহারকারীর সাথে কোনো যোগাযোগ নেই | পুরোনো মেইনফ্রেম, বেতন হিসাব |
   | **মাল্টিপ্রোগ্রামিং** | একাধিক প্রোগ্রাম মেমরিতে থাকে, একটি I/O-র জন্য অপেক্ষা করলে CPU অন্যটিকে দেয় | ব্যাংকিং সিস্টেম |
   | **টাইম-শেয়ারিং / মাল্টিটাস্কিং** | প্রতিটি কাজ নির্দিষ্ট সময়খণ্ড (quantum) পায়, তাই সব একসাথে চলছে মনে হয় | UNIX, Windows |
   | **মাল্টিপ্রসেসিং** | একাধিক CPU একসাথে কাজ করে — সত্যিকারের সমান্তরাল প্রক্রিয়াকরণ | Linux, macOS |
   | **রিয়েল-টাইম (RTOS)** | নির্দিষ্ট সময়সীমার মধ্যে অবশ্যই সাড়া দিতে হয় | এয়ারব্যাগ, চিকিৎসা যন্ত্র, রোবট |
   | **ডিস্ট্রিবিউটেড** | নেটওয়ার্কে যুক্ত বহু কম্পিউটার একটি সিস্টেমের মতো কাজ করে | LOCUS, Amoeba |
   | **নেটওয়ার্ক** | কেন্দ্রীয় সার্ভার ব্যবহারকারী, ফাইল ও প্রিন্টার ব্যবস্থাপনা করে | Windows Server |
   | **মোবাইল** | স্পর্শ-ভিত্তিক ইন্টারফেস, কম ব্যাটারি খরচ | Android, iOS |

   Points to note
   - DOS ছিল **single-user, single-tasking, CLI-ভিত্তিক** — এই তিনটি শব্দই এর পরিচয়।
   - উইন্ডোজের প্রাথমিক সংস্করণগুলো (Windows 3.1, 95, 98) আসলে **MS-DOS-এর উপর বসানো** একটি গ্রাফিক্যাল স্তর ছিল। Windows NT থেকে DOS-নির্ভরতা শেষ হয়।

   অপারেটিং সিস্টেমের কাজ
   ![The functions of an operating system: managing processes, memory, files, devices, security and the user interface](images/os-functions-gfg.webp)

   ***DOS (Disk Operating System)** ছিল একক-ব্যবহারকারী, একক-কাজের কমান্ড-লাইন ভিত্তিক OS। প্রকারভেদ — Batch, Time-sharing, Real-time, Distributed, Network ও Mobile OS। (Diagram: GeeksforGeeks, "Functions of Operating System".)*

6. **Write down the difference between Multitasking and Multiprocessing.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*

   Answer: Both let a computer do several things, but **multitasking uses one CPU and switches between tasks very fast**, while **multiprocessing uses two or more CPUs that genuinely run at the same time**.

   | Point | Multitasking | Multiprocessing |
   |---|---|---|
   | Number of CPUs | **One** | **Two or more** |
   | Execution | Tasks **take turns** — only one runs at any instant | Tasks run **truly in parallel** |
   | How it feels | *Appears* simultaneous because switching is so fast | Genuinely simultaneous |
   | Mechanism | Time slice (`quantum`) + context switching | Each process gets its own processor |
   | Speed gain | None in raw computing — only better CPU use | **Real** speed gain |
   | Cost | Cheap — needs only software support | Expensive — needs extra hardware |
   | If one CPU fails | Everything stops | The others **keep working** (fault tolerance) |
   | Main purpose | Share one CPU fairly, keep the system responsive | Increase speed and reliability |
   | Example | Writing in Word while music plays, on a single-core PC | A server with 2 physical processors; a modern multi-core PC |

   The difference drawn out
   ```
      MULTITASKING (one CPU, time slices)

         CPU : [A][B][C][A][B][C][A][B][C] ...
                ^  switching so fast it LOOKS parallel

      MULTIPROCESSING (two CPUs, real parallelism)

         CPU1: [======== A ========]
         CPU2: [======== B ========]
                ^  A and B really do run at the same moment
   ```

   Points to note
   - Modern computers do **both**. A 4-core PC runs 4 processes truly in parallel (multiprocessing) and time-slices the other 200 processes across those 4 cores (multitasking).
   - Two kinds of multiprocessing are worth naming: **SMP** (Symmetric — all CPUs are equal and share one OS copy) and **AMP** (Asymmetric — one master CPU controls the others).

7. **(b) What is the difference between micro kernel and macro kernel in the context of OS?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

   Answer: The difference is **how much of the operating system runs inside the kernel**.

   - In a `monolithic` (macro) kernel, **everything** — drivers, file system, memory manager, network stack — runs together in kernel space.
   - In a `microkernel`, only the **bare minimum** stays in kernel space; everything else is moved out into ordinary user-space servers.

   | Point | Microkernel | Monolithic (macro) kernel |
   |---|---|---|
   | What runs in kernel space | Only basic process management, inter-process communication and minimal hardware control | **All** OS services together |
   | Where drivers and file systems run | **User space** | **Kernel space** |
   | Size | Small | Large |
   | Speed | **Slower** — services exchange messages, which adds overhead | **Faster** — parts call each other directly |
   | Reliability | **High** — a failing component is isolated and does not bring the system down | Lower — one failing component can crash the whole system |
   | Extensibility | **Easier** to extend and port | Harder |
   | Design | More complex to design, simpler to maintain | Simpler to design, harder to debug |
   | IPC mechanism | Message queues | Signals and sockets |
   | Examples | MINIX, QNX, Symbian, L4; macOS is built on the Mach microkernel | **Linux**, Unix, MS-DOS, Windows 95 |

   The structural difference
   ```
      MONOLITHIC KERNEL                  MICROKERNEL

      +-----------------------+          +-----------------------+
      |      user programs    |          | user programs | file  |
      +-----------------------+          |               |system|
      | scheduler  file system|          |  drivers | network    |
      | memory mgr  drivers   |  KERNEL  +-----------------------+
      | network stack   IPC   |  SPACE   |  IPC | basic sched |  | KERNEL
      +-----------------------+          +-----------------------+ SPACE
      |       hardware        |          |       hardware        |

      Everything in kernel space        Only the minimum in kernel space
      -> fast, but one bug can          -> safe, but messages between
         crash everything                  servers cost time
   ```

   Points to note
   - The trade-off in one line: **monolithic buys speed at the cost of safety; microkernel buys safety at the cost of speed.**
   - Linux is **monolithic but modular** — drivers can be loaded and unloaded at run time as `kernel modules`, which gives some of the flexibility of a microkernel while keeping the speed. Windows and macOS are usually called **hybrid** kernels for the same reason.

   Micro against monolithic
   ![An operating system structure showing the kernel between hardware and applications](images/os-diagram-gfg.webp)

   *A **monolithic (macro) kernel** keeps file system, drivers, memory and networking all inside kernel space — fast, because everything is a function call, but large, and one faulty driver can crash the system (Linux). A **microkernel** keeps only the bare minimum in kernel space and runs the rest as user-space servers — more robust and easier to extend, but slower because of constant message passing (QNX, Minix). (Diagram: GeeksforGeeks, "What is an Operating System?".)*

8. **অথবা, (ক) Blocking এবং Buffering OS এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 610 (ET: N/A)]*

   Answer: দুটি সম্পূর্ণ আলাদা ধারণা — **Blocking** হলো একটি প্রসেসের **অপেক্ষায় আটকে যাওয়া**, আর **Buffering** হলো তথ্য সাময়িকভাবে **জমিয়ে রাখার** কৌশল।

   | বিষয় | Blocking | Buffering |
   |---|---|---|
   | কী | প্রসেসটি কোনো ঘটনার (যেমন I/O শেষ হওয়া) অপেক্ষায় **থেমে যায়** | তথ্য মূল গন্তব্যে যাওয়ার আগে **অস্থায়ী মেমরিতে জমা** হয় |
   | উদ্দেশ্য | প্রয়োজনীয় সম্পদ না পেলে প্রসেসকে অপেক্ষা করানো | গতির পার্থক্য সামাল দেওয়া, CPU-কে অপেক্ষা থেকে বাঁচানো |
   | প্রসেসের অবস্থা | `Running` → `Blocked/Waiting` অবস্থায় চলে যায় | প্রসেসের অবস্থা বদলায় না |
   | CPU-র উপর প্রভাব | CPU অন্য প্রসেসকে দেওয়া হয় | CPU কাজ চালিয়ে যেতে পারে |
   | কোথায় ঘটে | প্রসেস ব্যবস্থাপনায় | I/O ব্যবস্থাপনায় |
   | উদাহরণ | `scanf()` ডাকলে ব্যবহারকারী টাইপ না করা পর্যন্ত প্রসেস অপেক্ষা করে | কীবোর্ড বাফার, প্রিন্টার স্পুল, ভিডিও স্ট্রিমিংয়ের বাফার |

   Blocking কীভাবে কাজ করে
   ```
      Process A : "আমার ডিস্ক থেকে তথ্য দরকার"
                       |
                       v
         OS : A-কে Blocked অবস্থায় পাঠাও, CPU B-কে দাও
                       |
             ডিস্ক পড়া শেষ (interrupt)
                       |
                       v
         OS : A-কে আবার Ready সারিতে আনো
   ```

   Buffering কীভাবে কাজ করে
   ```
      দ্রুত CPU                বাফার             ধীর প্রিন্টার
      +--------+          +------------+        +----------+
      |  CPU   | =====>   |  buffer    | -----> | Printer  |
      | দ্রুত   |  দ্রুত     | (RAM)      | ধীরে    |          |
      +--------+          +------------+        +----------+

      CPU পুরো ফাইল বাফারে ফেলে দিয়েই অন্য কাজে চলে যায়।
      প্রিন্টার নিজের গতিতে বাফার থেকে নিয়ে ছাপে।
   ```

   Points to note
   - সহজে মনে রাখার সূত্র — **Blocking থামায় (প্রসেসকে), Buffering জমায় (তথ্যকে)**।
   - এ দুটির সাথে আরও দুটি সম্পর্কিত শব্দ আছে: **Spooling** (বাফারিংয়েরই একটি রূপ, কিন্তু ডিস্কে জমা হয় — যেমন প্রিন্ট কিউ) এবং **Caching** (সবচেয়ে বেশি ব্যবহৃত তথ্যের দ্রুত কপি রাখা)।

9. **(গ) Real Time System বলতে কী বোঝায় ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*

   Answer: **Real Time System** হলো এমন সিস্টেম, যেখানে কাজটি শুধু **সঠিক** হলেই চলবে না — **নির্দিষ্ট সময়সীমার (deadline) মধ্যেই** হতে হবে।

   মূল ধারণা
   - সাধারণ কম্পিউটারে দেরিতে উত্তর এলে বিরক্তি লাগে। রিয়েল-টাইম সিস্টেমে দেরিতে আসা উত্তর **ভুল উত্তরের সমান**, কারণ ততক্ষণে ঘটনাটি ঘটে গেছে।
   ```
      একটি গাড়ির এয়ারব্যাগ ব্যবস্থা :
         সংঘর্ষ সনাক্ত  ->  এয়ারব্যাগ খোলা

         ২০ মিলিসেকেন্ডে খুললে  ->  জীবন বাঁচে
         ২০০ মিলিসেকেন্ডে খুললে ->  হিসাব ঠিক, কিন্তু কোনো লাভ নেই
   ```

   **দুই প্রকার রিয়েল-টাইম সিস্টেম**

   | প্রকার | সময়সীমা ভাঙলে | উদাহরণ |
   |---|---|---|
   | **হার্ড রিয়েল-টাইম** | **সম্পূর্ণ ব্যর্থতা** — ভয়াবহ ক্ষতি হতে পারে | এয়ারব্যাগ, প্যারাশুট নিয়ন্ত্রণ, পারমাণবিক চুল্লি, পেসমেকার, ক্ষেপণাস্ত্র নির্দেশনা |
   | **সফট রিয়েল-টাইম** | মান কমে, কিন্তু সিস্টেম কাজ করতে থাকে | ভিডিও স্ট্রিমিং, অনলাইন গেম, ভিডিও কল, রিজার্ভেশন সিস্টেম |

   বৈশিষ্ট্যগুলো
   - **নির্ধারিত আচরণ (deterministic)** — একই ইনপুটে সব সময় একই সময়ে একই ফল।
   - **দ্রুত প্রতিক্রিয়া** এবং খুব কম `interrupt latency`।
   - **অগ্রাধিকার-ভিত্তিক preemptive শিডিউলিং** — জরুরি কাজ সঙ্গে সঙ্গে চলমান কাজকে সরিয়ে দিতে পারে।
   - **হার্ড রিয়েল-টাইমে ভার্চুয়াল মেমরি ব্যবহার করা হয় না**, কারণ পেজ ফল্ট কখন হবে তা আগে থেকে বলা যায় না — সময় অনিশ্চিত হয়ে পড়ে।
   - একসাথে অল্প কিছু কাজ চলে, এবং অ্যালগরিদম জটিল।

   উদাহরণ RTOS
   - **VxWorks, QNX, FreeRTOS, RTLinux** — এগুলো চিকিৎসা যন্ত্র, গাড়ি, রোবট ও মহাকাশযানে ব্যবহৃত হয়।

   Points to note
   - সবচেয়ে বড় ভুল ধারণা: রিয়েল-টাইম মানে **দ্রুত** নয়, মানে **সময়ের নিশ্চয়তা (predictable)**। একটি ধীর কিন্তু সব সময় ঠিক ১০০ মিলিসেকেন্ডে সাড়া দেওয়া সিস্টেম রিয়েল-টাইম; একটি খুব দ্রুত কিন্তু মাঝে মাঝে ১ সেকেন্ড নেওয়া সিস্টেম রিয়েল-টাইম নয়।
   - সাধারণ Windows বা Linux রিয়েল-টাইম নয়, কারণ এরা সময়ের কোনো **নিশ্চয়তা** দেয় না।

10. **Explain context switching in Operating System.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*

   Answer: `Context switching` হলো সেই প্রক্রিয়া, যেখানে অপারেটিং সিস্টেম চলমান একটি প্রসেসের **সম্পূর্ণ অবস্থা সংরক্ষণ করে** এবং অন্য একটি প্রসেসের **সংরক্ষিত অবস্থা ফিরিয়ে এনে** CPU তাকে দিয়ে দেয়।

   কেন দরকার
   - একটি CPU একবারে একটিমাত্র প্রসেস চালাতে পারে। তাই একাধিক প্রসেস চালানোর একমাত্র উপায় হলো দ্রুত অদলবদল করা — আর অদলবদলের সময় আগের প্রসেসটি **ঠিক যেখানে ছিল সেখান থেকেই** যেন আবার শুরু করতে পারে, সেটি নিশ্চিত করাই context switching-এর কাজ।

   "Context" বলতে কী বোঝায় — যা যা সংরক্ষণ করতে হয়
   ```
      - Program Counter (PC)   : পরবর্তী কোন নির্দেশ চলবে
      - CPU registers          : সব রেজিস্টারের বর্তমান মান
      - Stack Pointer          : স্ট্যাকের অবস্থান
      - Process state          : Running / Ready / Blocked
      - Memory management info : পেজ টেবিল, বেস ও লিমিট রেজিস্টার
      - Open files, I/O status, accounting information

      এই সবকিছু জমা হয় প্রসেসের PCB (Process Control Block)-এ
   ```

   ধাপে ধাপে
   ```
      1. কোনো ঘটনা ঘটে  - টাইমার শেষ, interrupt, অথবা I/O-র জন্য অপেক্ষা
      2. CPU কার্নেল মোডে যায়
      3. চলমান প্রসেস P1-এর সম্পূর্ণ context তার PCB-তে সংরক্ষিত হয়
      4. P1-কে Ready বা Blocked কিউতে পাঠানো হয়
      5. শিডিউলার পরবর্তী প্রসেস P2 বেছে নেয়
      6. P2-র PCB থেকে তার context পুনরুদ্ধার করা হয়
      7. CPU P2 চালাতে শুরু করে - ঠিক যেখানে সে থেমেছিল সেখান থেকে
   ```

   উদাহরণ
   - আপনি গান শুনতে শুনতে টাইপ করছেন। মিউজিক প্লেয়ার ও ওয়ার্ড প্রসেসর সেকেন্ডে বহুবার অদলবদল হচ্ছে — প্রতিবারই একটি context switch। এত দ্রুত হয় যে আপনার কাছে দুটোই একসাথে চলছে মনে হয়।

   কখন ঘটে

   | কারণ | ব্যাখ্যা |
   |---|---|
   | টাইম স্লাইস শেষ | মাল্টিটাস্কিংয়ে প্রতিটি প্রসেসের নির্দিষ্ট quantum ফুরালে |
   | I/O অনুরোধ | প্রসেসটি Blocked হয়ে যায়, CPU খালি হয় |
   | Interrupt | হার্ডওয়্যার সাড়া চায় |
   | উচ্চতর অগ্রাধিকারের প্রসেস | preemptive শিডিউলিংয়ে |
   | System call | কার্নেলের সেবা দরকার হলে |

   Points to note
   - **Context switching সম্পূর্ণ overhead** — এই সময়টুকুতে CPU কোনো ব্যবহারকারীর কাজই করে না, শুধু হিসাব রাখে। তাই এটি যত কম হয় তত ভালো।
   - **থ্রেডের context switch প্রসেসের চেয়ে অনেক দ্রুত**, কারণ একই প্রসেসের থ্রেডগুলো একই মেমরি স্পেস ব্যবহার করে — পেজ টেবিল বদলাতে হয় না।

   Context switching
   ![An operating system diagram showing the kernel managing processes between the hardware and user programs](images/os-diagram-gfg.webp)

   *A context switch is the OS saving the complete state of the running process — program counter, registers, memory maps — into its **PCB**, then loading another process's state and resuming it. It is pure overhead: no useful work happens during the switch, which is why an excessively small time quantum hurts throughput. (Diagram: GeeksforGeeks, "What is an Operating System?".)*

11. **Which Operating system is considered as an Open source?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

   Answer: **Linux** — the best-known open-source operating system.

   What "open source" means
   - The **source code is public**. Anyone can read it, change it, and redistribute it, usually under a licence such as the **GPL** (General Public License).
   - It is normally free of cost, but the real point is **freedom to modify**, not price.

   About Linux
   - The **kernel** was written by **Linus Torvalds** in **1991** and released under the GPL.
   - A complete usable system combines that kernel with GNU tools, which is why it is sometimes called **GNU/Linux**.
   - A ready-made package of kernel + tools + installer is called a **distribution**: **Ubuntu, Fedora, Debian, CentOS, Red Hat, Linux Mint, Kali**.
   - Its mascot is **Tux**, the penguin.

   Open source vs proprietary

   | Point | Open source | Proprietary (closed source) |
   |---|---|---|
   | Source code | **Public** | Secret |
   | Cost | Usually free | Paid licence |
   | Modification | Allowed by anyone | Not allowed |
   | Who develops it | A worldwide community | One company |
   | Security fixes | Many eyes find bugs; fixes can come quickly | Depends on the vendor |
   | Support | Community forums, or paid commercial support | Official vendor support |
   | Examples | **Linux**, Android (AOSP), FreeBSD, Ubuntu | **Windows**, macOS, iOS |

   Other open-source software worth naming
   - **Apache** and **Nginx** (web servers), **MySQL** and **PostgreSQL** (databases), **Firefox** (browser), **LibreOffice**, **GIMP**, **Python**, **VLC**.

   Points to note
   - **Android** is a tricky case. Its base, the **Android Open Source Project (AOSP)**, is open source and built on the Linux kernel — but Google's own apps and Play Services on top of it are proprietary. In an exam, "Linux" is always the safe answer.
   - Linux runs the overwhelming majority of the world's **web servers, supercomputers and cloud infrastructure**, even though its share of desktop PCs is small.

12. **What is kernel? Write down the objectives of kernel.** *[SPCB Sub-Assistant Programmer 2022 compact it 740 (ET: N/A)]*

   Answer: The `kernel` is the **core program of the operating system** — the part that is always in memory and that has **direct control of the hardware**.

   What makes the kernel special
   - It runs in **kernel mode** (privileged mode), where every CPU instruction is allowed. Ordinary programs run in **user mode** and must ask the kernel, through a `system call`, whenever they need hardware.
   - It is loaded first when the computer boots and stays in memory until shutdown.

   **Objectives / functions of the kernel**

   | Objective | What it does |
   |---|---|
   | **Process management** | Creates, schedules, suspends and terminates processes; performs context switching |
   | **Memory management** | Allocates and frees RAM, handles paging and virtual memory, keeps each process's memory separate |
   | **Device management** | Controls all hardware through device drivers; handles interrupts |
   | **File management** | Creates, reads, writes and deletes files; maintains the directory structure |
   | **System calls / API** | Provides the controlled doorway through which user programs request kernel services |
   | **Resource allocation** | Decides which process gets the CPU, memory and devices, and when |
   | **Protection and security** | Stops one process reading or damaging another's memory; enforces permissions |
   | **Inter-process communication** | Lets processes exchange data safely — pipes, message queues, shared memory, signals |

   Where the kernel sits
   ```
      +-------------------------------------+
      |      USER APPLICATIONS              |  user mode
      |      (browser, editor, games)       |
      +-------------------------------------+
      |      SHELL / system libraries       |
      +-------------------------------------+
                  |  system calls
                  v
      +-------------------------------------+
      |            KERNEL                   |  kernel mode
      |  scheduler | memory mgr | drivers   |  (privileged)
      |  file system | IPC | interrupts     |
      +-------------------------------------+
      |            HARDWARE                 |
      +-------------------------------------+
   ```

   Types of kernel
   - **Monolithic** — everything in kernel space; fast but one bug can crash all (Linux, Unix).
   - **Microkernel** — only the minimum in kernel space; safe but slower (MINIX, QNX).
   - **Hybrid** — a mix of both (Windows NT, macOS XNU).

   Points to note
   - The kernel is **not** the whole operating system. The OS = kernel + shell + system utilities + libraries. Saying "Linux is an operating system" is loose; strictly, **Linux is a kernel**, and Ubuntu is an operating system built around it.
   - A crash inside the kernel stops the entire machine — a **kernel panic** on Linux, a **blue screen** on Windows — because there is no higher authority left to recover.

   The kernel's place
   ![An operating system diagram with the kernel at the centre between hardware and user programs](images/os-diagram-gfg.webp)

   *The **kernel** is the core of the OS, the part permanently in memory and the only part running in privileged mode. Its objectives: manage the CPU, memory, devices and files; isolate and protect processes; and provide the **system-call** interface through which every program reaches the hardware. (Diagram: GeeksforGeeks, "What is an Operating System?".)*

   ![A user program making a system call, switching from user mode to kernel mode so the kernel can perform the privileged operation and return](images/system-call.webp)

   *A program cannot touch hardware directly. It issues a **system call**, the CPU switches from user mode to kernel mode, the kernel does the work and returns — which is the boundary that keeps one buggy program from destroying the machine. (Diagram: GeeksforGeeks, "Introduction of System Call".)*

13. **IBM প্রতিষ্ঠান কর্তৃক কোন Operating System প্রস্তুত করা হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*

   Answer: IBM-এর তৈরি সবচেয়ে পরিচিত অপারেটিং সিস্টেম **PC-DOS**, এবং এর পরবর্তী উত্তরসূরি **OS/2**।

   IBM-এর অপারেটিং সিস্টেমগুলো

   | অপারেটিং সিস্টেম | সাল | পরিচয় |
   |---|---|---|
   | **PC-DOS** | ১৯৮১ | প্রথম IBM PC-র জন্য। Microsoft-এর তৈরি MS-DOS-এরই IBM সংস্করণ |
   | **OS/2** | ১৯৮৭ | IBM ও Microsoft মিলে শুরু করে, পরে IBM একাই চালায়। DOS-এর চেয়ে উন্নত — মাল্টিটাস্কিং ও GUI ছিল |
   | **AIX** | ১৯৮৬ | IBM-এর নিজস্ব **UNIX** সংস্করণ, সার্ভার ও ওয়ার্কস্টেশনের জন্য |
   | **z/OS** | ২০০০ | IBM মেইনফ্রেমের অপারেটিং সিস্টেম, ব্যাংক ও বড় প্রতিষ্ঠানে ব্যবহৃত |
   | **OS/400 (IBM i)** | ১৯৮৮ | AS/400 মিনিকম্পিউটারের জন্য |

   প্রেক্ষাপট
   - ১৯৮১ সালে IBM তাদের প্রথম PC বাজারে আনে। অপারেটিং সিস্টেমটি তারা Microsoft-এর কাছ থেকে নেয়; IBM-এর কাছে এটি বিক্রি হতো **PC-DOS** নামে, আর Microsoft নিজে একই জিনিস **MS-DOS** নামে অন্য নির্মাতাদের কাছে বিক্রি করত। এই চুক্তিটিই Microsoft-কে বিশ্বের বৃহত্তম সফটওয়্যার কোম্পানি বানিয়ে দেয়।
   - **OS/2** প্রযুক্তিগতভাবে Windows-এর চেয়ে এগিয়ে ছিল, কিন্তু Windows 3.1 ও Windows 95-এর জনপ্রিয়তার কাছে বাজারে হেরে যায়।

   Points to note
   - প্রশ্নে যদি একটি নাম চাওয়া হয় — **OS/2** লিখুন, কারণ এটিই সম্পূর্ণভাবে IBM-এর নিজস্ব। **PC-DOS** লিখলে পাশে এক লাইনে উল্লেখ করুন যে মূল কোড Microsoft-এর।
   - মেইনফ্রেম প্রসঙ্গে প্রশ্ন হলে উত্তর **z/OS**; UNIX প্রসঙ্গে হলে **AIX**।

14. **Explain: Kernel, Cache, Virtual Memory and RAID.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 872-873 (ET: N/A)]*

   Answer:

   **১. Kernel**
   - অপারেটিং সিস্টেমের **মূল অংশ**, যা সরাসরি হার্ডওয়্যার নিয়ন্ত্রণ করে। এটি **kernel mode**-এ চলে, যেখানে সব ধরনের নির্দেশ চালানোর অনুমতি আছে।
   - কাজ — প্রসেস ব্যবস্থাপনা, মেমরি ব্যবস্থাপনা, ডিভাইস ড্রাইভার, ফাইল সিস্টেম ও system call সরবরাহ।
   - প্রকার — **Monolithic** (Linux), **Microkernel** (QNX), **Hybrid** (Windows NT)।

   **২. Cache**
   - CPU ও মূল মেমরির (RAM) মাঝখানে বসানো একটি **খুব দ্রুত কিন্তু ছোট** মেমরি, যা সম্প্রতি ও ঘনঘন ব্যবহৃত তথ্য ধরে রাখে।
   - এটি `SRAM` দিয়ে তৈরি — RAM-এর `DRAM`-এর চেয়ে অনেক দ্রুত, কিন্তু অনেক বেশি দামি।
   ```
      CPU যা চায় তা cache-এ পাওয়া গেলে   ->  CACHE HIT   (দ্রুত)
      না পাওয়া গেলে RAM থেকে আনতে হয়      ->  CACHE MISS  (ধীর)

      স্তরগুলো :  L1 (সবচেয়ে ছোট ও দ্রুত, CPU কোরের ভেতরে)
                  L2 (মাঝারি)
                  L3 (বড়, সব কোর ভাগাভাগি করে)
   ```

   **৩. Virtual Memory**
   - একটি কৌশল যেখানে **হার্ড ডিস্কের একটি অংশকে বাড়তি RAM হিসেবে ব্যবহার করা হয়**, ফলে RAM-এর চেয়ে বড় প্রোগ্রামও চালানো যায়।
   - প্রোগ্রামের যে অংশটুকু এই মুহূর্তে দরকার, কেবল সেটুকুই RAM-এ আনা হয় — একে বলে **demand paging**। বাকিটা ডিস্কের `swap` এলাকায় থাকে।
   - দরকারি পেজ RAM-এ না থাকলে যে ঘটনা ঘটে তার নাম **page fault**।
   - উইন্ডোজে এর নাম **pagefile**, লিনাক্সে **swap partition**।

   **৪. RAID**
   - **Redundant Array of Independent Disks** — একাধিক ডিস্ককে একত্র করে একটি ইউনিট হিসেবে ব্যবহার করা, যাতে **গতি বাড়ে, নিরাপত্তা বাড়ে, অথবা দুটোই**।

   | স্তর | পদ্ধতি | সুবিধা |
   |---|---|---|
   | RAID 0 | Striping | সবচেয়ে দ্রুত, কিন্তু কোনো সুরক্ষা নেই |
   | RAID 1 | Mirroring | পূর্ণ নকল — সর্বোচ্চ নিরাপত্তা |
   | RAID 5 | Striping + বণ্টিত parity | ১টি ডিস্ক নষ্ট হলেও চলে |
   | RAID 6 | দ্বিগুণ parity | ২টি ডিস্ক নষ্ট হলেও চলে |
   | RAID 10 | Mirror + Stripe | দ্রুত ও নিরাপদ, ৪টি ডিস্ক লাগে |

   Points to note
   - **Cache ও Virtual Memory-র ধারণা একই, দিক উল্টো** — cache ধীর RAM-এর সামনে দ্রুত মেমরি বসায়; virtual memory দামি RAM-এর পেছনে সস্তা ডিস্ক বসায়।
   - **RAID কোনো ব্যাকআপ নয়** — ভুলে ফাইল মুছলে RAID সব ডিস্ক থেকেই মুছে দেবে। এটি কেবল **হার্ডওয়্যার নষ্ট হওয়া** থেকে বাঁচায়।

15. **(a) Briefly describe the function that measure the efficiency of an operating system.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1025 (ET: N/A)]*

   Answer: The efficiency of an operating system is judged by a set of **scheduling and performance measures**. The main ones are below.

   | Measure | What it means | Want it |
   |---|---|---|
   | **CPU utilisation** | The percentage of time the CPU is doing useful work rather than sitting idle | **High** (ideally 40–90%) |
   | **Throughput** | The number of processes completed per unit of time | **High** |
   | **Turnaround time** | Total time from a process arriving to it finishing = waiting + execution + I/O | **Low** |
   | **Waiting time** | The total time a process spends sitting in the ready queue | **Low** |
   | **Response time** | Time from submitting a request to the **first** response appearing (not the full answer) | **Low** |
   | **Fairness** | Every process eventually gets the CPU; nobody is starved | **High** |
   | **Reliability** | The system keeps running correctly without crashing | **High** |

   The formulas
   ```
      Turnaround Time = Completion Time - Arrival Time

      Waiting Time    = Turnaround Time - Burst Time

      Response Time   = First time on CPU - Arrival Time

      Throughput      = number of processes completed / total time

      CPU utilisation = (busy time / total time) x 100 %
   ```

   A worked example
   ```
      Process P1 : arrives at 0, needs 5 units of CPU,
                   first gets the CPU at 2, finishes at 9

         Turnaround = 9 - 0 = 9
         Waiting    = 9 - 5 = 4
         Response   = 2 - 0 = 2
   ```

   Why these measures pull against each other
   - Pushing **CPU utilisation to 100%** usually makes **response time worse**, because the ready queue grows long.
   - **Throughput** favours running short jobs first, but that can **starve** long jobs, which destroys fairness.
   - A **batch system** optimises throughput and CPU utilisation; an **interactive system** optimises response time; a **real-time system** optimises meeting deadlines. No single scheduler is best for all three.

   Points to note
   - Do not confuse **response time** with **turnaround time**. Response time is how long before you see *something*; turnaround time is how long before the job is *finished*. For an interactive user, response time matters far more.
   - Memory measures also count towards OS efficiency — the **page-fault rate**, the amount of **fragmentation**, and how much RAM the OS itself consumes (its `overhead`).

16. **What is the difference between micro kernel and macro kernel? What are the sub components of I/O manager in Windows NT?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1052-1053 (ET: BUET)]*

   Answer:

   **Part 1 — Microkernel vs macro (monolithic) kernel**

   | Point | Microkernel | Monolithic (macro) kernel |
   |---|---|---|
   | What runs in kernel space | Only the minimum — basic process management, IPC, minimal hardware control | **All** OS services together |
   | Drivers and file systems | Run in **user space** | Run in **kernel space** |
   | Size | Small | Large |
   | Speed | Slower — message passing adds overhead | Faster — direct calls |
   | Reliability | **High** — a failed component is isolated | Lower — one failure can crash everything |
   | Extensibility | Easier to extend and port | Harder |
   | IPC | Message queues | Signals and sockets |
   | Examples | MINIX, QNX, Symbian, L4 | **Linux**, Unix, MS-DOS |

   **Part 2 — Sub-components of the I/O Manager in Windows**

   The Windows `I/O Manager` is the part of the Windows Executive that handles all input and output. It works by turning every request into an **IRP** (I/O Request Packet) and passing it down a stack of drivers.

   | Sub-component | What it does |
   |---|---|
   | **Cache Manager** | Keeps recently used file data in memory so repeated reads do not touch the disk |
   | **File System Drivers** | Implement the file systems — `NTFS`, `FAT32`, `exFAT`, CDFS |
   | **Network Redirectors / Servers** | Make files on another machine look like local files |
   | **Device Drivers** | Control the actual hardware — disk, keyboard, printer, network card |
   | **Plug and Play (PnP) Manager** | Detects new hardware, assigns resources, loads the right driver |
   | **Power Manager** | Handles sleep, hibernate and power states for devices |
   | **WDM / WMI routines** | Let administrators manage and monitor drivers |

   How a read request travels
   ```
      Application calls ReadFile()
             |
             v
      I/O Manager  ->  builds an IRP (I/O Request Packet)
             |
             v
      File System Driver (NTFS)  ->  works out which disk blocks
             |
             v
      Device Driver (disk)  ->  issues the hardware command
             |
             v
      HARDWARE  ->  data comes back up the same stack
   ```

   Points to note
   - The one-line summary for part 1: **monolithic = fast but fragile; microkernel = safe but slower.**
   - Windows is usually called a **hybrid kernel** — microkernel in design but with drivers and graphics kept in kernel space for speed, so it is neither purely one nor the other.

17. **What is operating System? What are the main components of operating System?** *[Bangladesh Competition Commission Programmer 2019 compact it 1059 (ET: DU)]*

   Answer: An **operating system** is the system software that acts as an **intermediary between the computer hardware and the user**, managing all the machine's resources and providing a controlled environment in which programs can run.

   ![Block diagram of an operating system sitting between the hardware at the bottom and the users and application programs at the top, showing that every application reaches the hardware only through the operating system](images/os-diagram-gfg.webp)

   *The operating system is the only layer that touches the hardware. Applications never do — they ask the OS, and the OS does it for them. That single rule is what makes protection and resource sharing possible. (Diagram: GeeksforGeeks, "Introduction of Operating System".)*

   **Main components of an operating system**

   | Component | What it manages |
   |---|---|
   | **Process management** | Creating, scheduling, suspending and killing processes; context switching; handling deadlock |
   | **Memory management** | Allocating and freeing RAM, paging, segmentation, virtual memory, keeping processes apart |
   | **File management** | Creating, reading, writing and deleting files; directory structure; permissions |
   | **Device (I/O) management** | Device drivers, buffering, spooling, interrupt handling |
   | **Secondary storage management** | Free-space tracking, storage allocation, disk scheduling |
   | **Security and protection** | Authentication, access control, isolating one process from another |
   | **Command interpreter (shell)** | Takes the user's commands and has the kernel carry them out |
   | **Networking** | Communication between machines |

   The two parts everyone must be able to name
   - **Kernel** — the core, running in privileged mode, in direct control of the hardware.
   - **Shell** — the outer layer, the interface through which the user talks to the kernel.

   Points to note
   - Examples: **Windows, Linux, macOS, Unix, Android, iOS**.
   - A simple way to state its purpose in an exam: the OS exists to make the hardware **convenient** to use and to make resource use **efficient**. Convenience is for the user, efficiency is for the machine.

   What an operating system is made of
   ![The operating system sitting between the hardware and the user applications, providing process, memory, file and device management](images/os-diagram-gfg.webp)

   *The OS is the layer between hardware and applications. Its components: the **kernel**, **process management**, **memory management**, **file system**, **device drivers and I/O**, **security and protection**, plus the **user interface** (shell or GUI). (Diagram: GeeksforGeeks, "What is an Operating System?".)*

18. **(গ) Operating System-এর সংগঠন সহ কাজ উল্লেখ করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1067-1068 (ET: N/A)]*

   Answer:

   **অপারেটিং সিস্টেমের সংগঠন (Organisation / Structure)**

   ![Block diagram of an operating system sitting between the hardware at the bottom and the users and application programs at the top, showing that every application reaches the hardware only through the operating system](images/os-diagram-gfg.webp)

   *নিচে হার্ডওয়্যার, তার উপর অপারেটিং সিস্টেম, সবার উপরে ব্যবহারকারী ও অ্যাপ্লিকেশন। কোনো অ্যাপ্লিকেশন সরাসরি হার্ডওয়্যার স্পর্শ করতে পারে না — সব অনুরোধ অপারেটিং সিস্টেমের মধ্য দিয়ে যায়। (Diagram: GeeksforGeeks, "Introduction of Operating System".)*

   স্তরগুলো
   ```
      +-------------------------------------+
      |  ব্যবহারকারী ও অ্যাপ্লিকেশন প্রোগ্রাম    |   user mode
      +-------------------------------------+
      |  Shell / সিস্টেম লাইব্রেরি             |
      +-------------------------------------+
                  |  system call
                  v
      +-------------------------------------+
      |            KERNEL                   |   kernel mode
      |  শিডিউলার | মেমরি ম্যানেজার | ড্রাইভার |
      |  ফাইল সিস্টেম | IPC | interrupt       |
      +-------------------------------------+
      |            HARDWARE                 |
      +-------------------------------------+
   ```

   **অপারেটিং সিস্টেমের কাজ**

   | কাজ | বিবরণ |
   |---|---|
   | **প্রসেস ব্যবস্থাপনা** | প্রসেস তৈরি, শিডিউল, থামানো ও শেষ করা; context switching |
   | **মেমরি ব্যবস্থাপনা** | কোন প্রসেস কতটুকু RAM পাবে তা বণ্টন ও ফেরত নেওয়া; পেজিং ও ভার্চুয়াল মেমরি |
   | **ফাইল ব্যবস্থাপনা** | ফাইল তৈরি, পড়া, লেখা, মোছা; ডিরেক্টরি কাঠামো ও অনুমতি |
   | **ডিভাইস ব্যবস্থাপনা** | ড্রাইভারের মাধ্যমে কীবোর্ড, মাউস, প্রিন্টার, ডিস্ক নিয়ন্ত্রণ; buffering ও spooling |
   | **নিরাপত্তা ও সুরক্ষা** | পাসওয়ার্ড, অনুমতি; এক প্রসেসকে অন্যের মেমরি স্পর্শ করতে না দেওয়া |
   | **সম্পদ বণ্টন** | CPU, মেমরি ও ডিভাইস কাকে কখন দেওয়া হবে তা নির্ধারণ |
   | **ব্যবহারকারী ইন্টারফেস** | CLI (shell) বা GUI |
   | **হিসাব রাখা** | কোন ব্যবহারকারী কতটুকু সম্পদ ব্যবহার করল |

   **সংগঠনের ধরনগুলো**

   | কাঠামো | বৈশিষ্ট্য | উদাহরণ |
   |---|---|---|
   | **Monolithic** | সব সেবা একসাথে কার্নেলে | Linux, Unix |
   | **Layered** | স্তরে স্তরে সাজানো, প্রতিটি স্তর নিচেরটির উপর নির্ভরশীল | THE OS |
   | **Microkernel** | কার্নেলে শুধু ন্যূনতম, বাকিটা user space-এ | QNX, MINIX |
   | **Modular** | মূলত monolithic, কিন্তু মডিউল চলাকালে লোড/আনলোড করা যায় | আধুনিক Linux |
   | **Hybrid** | দুটোর মিশ্রণ | Windows NT, macOS |

   Points to note
   - **Kernel = ইঞ্জিন, Shell = ইন্টারফেস** — এই দুটি নাম উত্তরে অবশ্যই থাকা চাই।
   - অপারেটিং সিস্টেমের দুটি মূল উদ্দেশ্য — ব্যবহারকারীর জন্য **সুবিধা (convenience)** এবং যন্ত্রের জন্য **দক্ষতা (efficiency)**।

19. **(খ) Time shearing operating system and Real time operating system-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072 (ET: N/A)]*

   Answer: দুটোই একাধিক কাজ সামলায়, কিন্তু লক্ষ্য সম্পূর্ণ আলাদা — **টাইম-শেয়ারিং চায় সবার জন্য ন্যায্য ভাগ, রিয়েল-টাইম চায় নির্দিষ্ট সময়সীমা রক্ষা**।

   | বিষয় | Time-sharing OS | Real-time OS (RTOS) |
   |---|---|---|
   | মূল লক্ষ্য | প্রতিটি ব্যবহারকারী/কাজকে **ন্যায্য ভাগ** ও দ্রুত সাড়া দেওয়া | প্রতিটি কাজ **নির্দিষ্ট সময়সীমার (deadline) মধ্যে** শেষ করা |
   | সময়ের নিশ্চয়তা | **নেই** — গড়ে দ্রুত, কিন্তু গ্যারান্টি নেই | **আছে** — সময় নির্ধারিত ও পূর্বানুমেয় (deterministic) |
   | শিডিউলিং | Round Robin, নির্দিষ্ট time quantum | **অগ্রাধিকার-ভিত্তিক** preemptive |
   | দেরি হলে | ব্যবহারকারীর বিরক্তি, কিন্তু ক্ষতি নেই | **সিস্টেম ব্যর্থ** — ভয়াবহ ক্ষতি হতে পারে |
   | ভার্চুয়াল মেমরি | ব্যবহার করে | হার্ড রিয়েল-টাইমে **করে না** (পেজ ফল্টের সময় অনিশ্চিত) |
   | একসাথে কাজ | অনেক ব্যবহারকারী ও অনেক কাজ | তুলনামূলক অল্প কিন্তু জরুরি কাজ |
   | কার্নেল | সাধারণ | ছোট, দ্রুত, কম `interrupt latency` |
   | উদাহরণ | UNIX, Linux, Windows, IBM VM/CMS | VxWorks, QNX, FreeRTOS, RTLinux |
   | প্রয়োগ | অফিস, সার্ভার, ব্যক্তিগত কম্পিউটার | এয়ারব্যাগ, পেসমেকার, রোবট, ক্ষেপণাস্ত্র, শিল্পকারখানা |

   পার্থক্যটি একটি উদাহরণে
   ```
      TIME-SHARING :
         ৫০ জন ব্যবহারকারী একই সার্ভারে কাজ করছেন।
         প্রত্যেকে পালা করে ১০ মিলিসেকেন্ড করে CPU পান।
         কারও কাজ ১ সেকেন্ড দেরি হলে তিনি শুধু বিরক্ত হন।

      REAL-TIME :
         গাড়ির এয়ারব্যাগ নিয়ন্ত্রক।
         সংঘর্ষ সনাক্তের ২০ মিলিসেকেন্ডের মধ্যে এয়ারব্যাগ খুলতেই হবে।
         ১ সেকেন্ড দেরি হলে কাজটি সম্পূর্ণ ব্যর্থ।
   ```

   Points to note
   - সবচেয়ে বড় ভুল ধারণা — **রিয়েল-টাইম মানে দ্রুত নয়, মানে সময়ের নিশ্চয়তা**। একটি RTOS গড়ে Windows-এর চেয়ে ধীরও হতে পারে, কিন্তু তার সর্বোচ্চ সময় নির্ধারিত।
   - রিয়েল-টাইম দুই রকম — **হার্ড** (সময়সীমা ভাঙলে সম্পূর্ণ ব্যর্থতা) ও **সফট** (মান কমে, কিন্তু চলতে থাকে, যেমন ভিডিও স্ট্রিমিং)।

20. **(ক) মাল্টি প্রোগ্রামিং অপারেটিং সিস্টেম কী? সচিত্র বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1092 (ET: N/A)]*

   Answer: **মাল্টিপ্রোগ্রামিং অপারেটিং সিস্টেম** হলো এমন সিস্টেম, যেখানে **একাধিক প্রোগ্রাম একসাথে মূল মেমরিতে রাখা হয়**, এবং একটি প্রোগ্রাম I/O-র জন্য অপেক্ষা করতে শুরু করলে CPU সঙ্গে সঙ্গে অন্য একটি প্রোগ্রাম চালাতে শুরু করে।

   কেন এটি দরকার
   ```
      একটি CPU নির্দেশ  : প্রায় ১ ন্যানোসেকেন্ড
      একটি ডিস্ক পড়া    : প্রায় ১০ মিলিসেকেন্ড

      অর্থাৎ ডিস্ক পড়তে CPU-র চেয়ে প্রায় ১ কোটি গুণ বেশি সময় লাগে।
      এই পুরো সময়টা CPU বসে থাকলে বিপুল অপচয় হয়।
   ```

   সচিত্র বর্ণনা
   ```
      মূল মেমরি (RAM)
      +-----------------------------+
      |  অপারেটিং সিস্টেম            |
      +-----------------------------+
      |  প্রোগ্রাম A                  |  <-- তিনটিই একসাথে
      +-----------------------------+      মেমরিতে আছে
      |  প্রোগ্রাম B                  |
      +-----------------------------+
      |  প্রোগ্রাম C                  |
      +-----------------------------+
      |  খালি জায়গা                  |
      +-----------------------------+


      সময়ের সাথে CPU কী করছে :

      মাল্টিপ্রোগ্রামিং ছাড়া :
         A চলে |------ A ডিস্কের অপেক্ষায় ------| A চলে |
         CPU :  [ব্যস্ত] [      অলস, অপচয়        ] [ব্যস্ত]

      মাল্টিপ্রোগ্রামিং সহ :
         A :   [চলে ] [--- অপেক্ষা ---]      [চলে]
         B :          [চলে] [-- অপেক্ষা --]
         C :                [ চলে ]
         CPU : [ব্যস্ত][ব্যস্ত][ ব্যস্ত ]      [ব্যস্ত]
                        ^ CPU কখনো অলস থাকছে না
   ```

   কাজের ধাপ
   ```
      1. একাধিক প্রোগ্রাম একসাথে মেমরিতে লোড হয়
      2. CPU প্রোগ্রাম A চালায়
      3. A-র I/O দরকার হয়  ->  A Blocked অবস্থায় যায়
      4. OS context switch করে CPU-কে B-র হাতে দেয়
      5. A-র I/O শেষ হলে A আবার Ready সারিতে ফেরে
      6. এভাবে CPU কখনো অলস থাকে না
   ```

   সুবিধা ও অসুবিধা

   | সুবিধা | অসুবিধা |
   |---|---|
   | CPU-র ব্যবহার অনেক বেড়ে যায় | মেমরি ব্যবস্থাপনা জটিল হয় |
   | Throughput (একক সময়ে শেষ হওয়া কাজের সংখ্যা) বাড়ে | CPU শিডিউলিং দরকার হয় |
   | সম্পদের দক্ষ ভাগাভাগি | বেশি RAM লাগে |
   | অপেক্ষার সময় কমে | এক প্রোগ্রাম থেকে অন্যটিকে সুরক্ষা দিতে হয় |

   Points to note
   - মাল্টিপ্রোগ্রামিংয়ে **সত্যিকারের সমান্তরাল কাজ হয় না** — একটি CPU-তে একবারে একটিই প্রোগ্রাম চলে। যা দূর হয় তা হলো **CPU-র অলস সময়**।
   - **মাল্টিপ্রোগ্রামিং বনাম মাল্টিটাস্কিং**: মাল্টিপ্রোগ্রামিং প্রসেস বদলায় যখন সে **I/O-র জন্য আটকে যায়**; মাল্টিটাস্কিং বদলায় **নির্দিষ্ট সময়খণ্ড (quantum) শেষ হলে**, যাতে ব্যবহারকারী দ্রুত সাড়া পান। উদাহরণ — ব্যাংকিং সিস্টেম, রেলওয়ে সার্ভার।

21. **Discuss the Operating System architecture and how it works?** *[BINA Assistant Programmer 2019 compact it 1155 (ET: IBA)]*

   Answer: An operating system is built in **layers**, each one hiding the messy detail of the layer below it. Applications sit at the top, hardware at the bottom, and the kernel is the privileged layer in between.

   ![Block diagram of an operating system sitting between the hardware at the bottom and the users and application programs at the top, showing that every application reaches the hardware only through the operating system](images/os-diagram-gfg.webp)

   *Everything an application wants from the hardware must pass through the operating system. That single rule is what lets the OS enforce protection, share resources fairly, and present the same simple interface no matter what hardware is underneath. (Diagram: GeeksforGeeks, "Introduction of Operating System".)*

   The architecture in detail
   ```
      +---------------------------------------------+
      |   USER APPLICATIONS                         |  user mode
      |   browser, editor, games, your program      |  (restricted)
      +---------------------------------------------+
      |   SHELL  /  GUI  /  system libraries        |
      +---------------------------------------------+
                    |  SYSTEM CALL  (the only doorway)
                    v
      +---------------------------------------------+
      |   KERNEL                                    |  kernel mode
      |   +------------+ +----------------------+   |  (privileged)
      |   | Scheduler  | | Memory manager       |   |
      |   +------------+ +----------------------+   |
      |   | File system| | Device drivers / IPC |   |
      |   +------------+ +----------------------+   |
      +---------------------------------------------+
      |   HARDWARE                                  |
      |   CPU | RAM | disk | keyboard | network      |
      +---------------------------------------------+
   ```

   How it works — the journey of one request
   ```
      1. Your program calls  printf("hello")
      2. The C library turns it into the system call  write()
      3. The CPU switches from USER MODE to KERNEL MODE (a trap)
      4. The kernel checks you are allowed to do this
      5. The kernel's device driver sends the characters to the screen
      6. The CPU switches back to USER MODE
      7. Your program continues on the next line
   ```

   Why two modes exist
   - **User mode** — restricted. A program here cannot touch hardware, cannot read another process's memory, and cannot run privileged instructions. If it tries, the hardware raises an exception and the OS kills it.
   - **Kernel mode** — unrestricted. Everything is allowed, which is why only the kernel is permitted to run here.
   - This split is the entire basis of operating-system protection: a buggy or hostile program simply **cannot** reach the hardware without asking.

   The common architectures

   | Structure | Idea | Example |
   |---|---|---|
   | **Monolithic** | All services together in kernel space — fast, fragile | Linux, Unix |
   | **Layered** | Strict layers, each using only the one below | THE OS |
   | **Microkernel** | Minimum in the kernel, services in user space — safe, slower | QNX, MINIX |
   | **Modular** | Monolithic, but modules load and unload at run time | Modern Linux |
   | **Hybrid** | A mix of monolithic and microkernel | Windows NT, macOS |

   Points to note
   - The **system call** is the heart of the design. It is the only controlled doorway from user mode into kernel mode, and every file read, every network packet and every pixel drawn passes through one.
   - Describing the architecture well in an exam means naming three things: the **layers**, the **two modes**, and the **system call** that joins them.

22. **Difference between Multiprocessing and Multitasking.** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1169 (ET: N/A)]*

   Answer: **Multitasking uses one CPU and switches between tasks so fast that they seem simultaneous; multiprocessing uses two or more CPUs that really do run at the same time.**

   | Point | Multiprocessing | Multitasking |
   |---|---|---|
   | Number of CPUs | **Two or more** | **One** |
   | Execution | **Truly parallel** | Interleaved — only one runs at any instant |
   | Mechanism | Each process gets its own processor | Time slice (`quantum`) + context switching |
   | Speed gain | **Real** — work genuinely finishes faster | None in raw computing; only less idle CPU time |
   | Cost | Expensive — extra hardware needed | Cheap — software only |
   | If one CPU fails | Others keep working (**fault tolerance**) | Everything stops |
   | Purpose | Speed, performance and reliability | Share one CPU fairly, stay responsive |
   | Example | A dual-processor server; a multi-core PC running 4 threads at once | Typing in Word while music plays, on a single-core PC |

   Drawn out
   ```
      MULTIPROCESSING (two CPUs)

         CPU1: [========== Process A ==========]
         CPU2: [========== Process B ==========]
               ^ A and B execute at the SAME MOMENT

      MULTITASKING (one CPU)

         CPU : [A][B][A][B][A][B][A][B] ...
               ^ only one at a time, but switched so fast
                 that it LOOKS simultaneous
   ```

   Points to note
   - Every modern computer does **both at once**: a 4-core machine runs 4 things in genuine parallel (multiprocessing) and time-slices its other 200 processes across those 4 cores (multitasking).
   - Two flavours of multiprocessing are worth naming — **SMP** (symmetric: all CPUs equal, one shared OS) and **AMP** (asymmetric: a master CPU directs the others).

23. **Difference between Multitasking and Multiprogramming.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*

   Answer: Multiprogramming and multitasking both keep several programs in memory on **one CPU**. The difference is **when the CPU switches**.

   - **Multiprogramming** switches only when the running process **blocks**, usually for I/O. Its aim is to stop the CPU sitting idle.
   - **Multitasking** switches when a short **time slice** runs out, whether the process blocked or not. Its aim is to keep every task responsive.

   | Point | Multiprogramming | Multitasking (time-sharing) |
   |---|---|---|
   | Number of CPUs | One | One |
   | **When it switches** | When the running process **waits for I/O** | When its **time quantum** expires |
   | Switching is | Non-preemptive by nature — the process gives up the CPU | **Preemptive** — the OS takes the CPU away |
   | Main goal | Maximise **CPU utilisation** and throughput | Minimise **response time**, stay interactive |
   | User interaction | Little or none | Direct and constant |
   | A long job can | Hold the CPU for a long time | Never hold it beyond one quantum |
   | Context switches | Fewer | Many more |
   | Typical use | Batch and background systems — banking, billing | Interactive systems — Windows, Linux desktops |

   Seen on a timeline
   ```
      MULTIPROGRAMMING - switch only on I/O

         A : [===== runs long =====][waits I/O]
         B :                        [===== runs =====]
                                    ^ B had to wait for A to block

      MULTITASKING - switch every quantum

         A : [A][  ][A][  ][A][  ]
         B : [  ][B][  ][B][  ][B]
              ^ fixed slices, so B never waits long
   ```

   Points to note
   - **Multitasking is multiprogramming plus a timer.** Every multitasking system is a multiprogramming system; the extra ingredient is the hardware timer interrupt that forces the switch.
   - Keep three terms apart: **multiprogramming** (one CPU, switch on block), **multitasking** (one CPU, switch on quantum), **multiprocessing** (many CPUs, true parallelism).

24. **Explain the functionalities of operating system.** *[ICT Ministry Assistant Programmer 2017 compact it 1239-1240 (ET: N/A)]*

   Answer: The operating system's job is to **manage every resource of the computer** and to give programs a simple, safe environment in which to run.

   ![Diagram showing the main functions of an operating system — process management, memory management, file management, device management, security and user interface — arranged around the operating system at the centre](images/os-functions-gfg.webp)

   *Each function manages one class of resource. Together they are the whole job of an operating system: decide who gets what, and make sure nobody can take what is not theirs. (Diagram: GeeksforGeeks, "Functions of Operating System".)*

   | Function | What the OS actually does |
   |---|---|
   | **Process management** | Creates, schedules, suspends and terminates processes; performs context switching; handles deadlock and synchronisation |
   | **Memory management** | Decides which process gets which part of RAM and when; allocates and frees it; runs paging and virtual memory; keeps processes apart |
   | **File management** | Creates, reads, writes, renames and deletes files; maintains the directory tree; enforces permissions |
   | **Device (I/O) management** | Controls all hardware through drivers; handles buffering, caching, spooling and interrupts |
   | **Secondary storage management** | Tracks free space, allocates blocks, schedules disk access |
   | **Security and protection** | Passwords and authentication, access control, stopping one process reading another's memory |
   | **Resource allocation** | Decides which process gets the CPU, memory and devices, and in what order |
   | **Job accounting** | Records how much CPU time, memory and disk each user or job consumed |
   | **Error detection** | Watches for hardware faults and program errors and takes corrective action |
   | **User interface** | Provides the `CLI` (shell) or `GUI` through which the user works |
   | **Networking** | Lets the machine communicate with others |

   The two goals behind all of it
   ```
      CONVENIENCE : make the hardware easy to use
                    (you save a "file"; you never think
                     about disk sectors and head positions)

      EFFICIENCY  : make resource use optimal
                    (CPU never idle, RAM never wasted,
                     disk accesses minimised)
   ```

   Points to note
   - A useful way to remember the list: the OS is a **manager of four things — processor, memory, devices, files** — plus **security** and a **user interface** wrapped around them.
   - The OS is itself a program, but a privileged one: it runs in **kernel mode**, where it is the only software allowed to touch the hardware directly.

   The jobs the OS does
   ![The main functions of an operating system: process management, memory management, file management, device management, security and user interface](images/os-functions-gfg.webp)

   *Six functions worth listing: **process management** (creation, scheduling, termination), **memory management** (allocation, paging, protection), **file management** (storage, directories, access rights), **device management** (drivers, buffering, spooling), **security and protection**, and the **user interface**. (Diagram: GeeksforGeeks, "Functions of Operating System".)*

25. **Differentiate between Multitasking, Multiprogramming, Multithreading, and Multiprocessing in an Operating System with suitable examples.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: These four OS concepts all aim to get more work done in less time, but they operate at different levels: **Multiprogramming** keeps one CPU busy during I/O waits, **Multitasking** shares one CPU rapidly among user apps, **Multithreading** splits one app into concurrent threads, and **Multiprocessing** uses multiple CPUs/cores at the exact same time.

   ![Diagram showing how multitasking switches a single CPU rapidly between multiple processes like a browser, editor, and music player](images/multitasking-gfg.png)

   *How an OS switches the CPU rapidly between multiple tasks in multitasking. (Diagram: GeeksforGeeks, "Multiprogramming vs Multitasking".)*

   Detailed Explanation with Examples
   - **Multiprogramming:** Loads multiple programs into RAM at once. When one program waits for slow I/O (like reading a disk), the OS switches the CPU to another program so the CPU never sits idle. *Example:* Running a batch payroll calculation while another job waits for a printer.
   - **Multitasking (Time-Sharing):** Gives each running program a tiny time slice (`time quantum`) and switches rapidly on a single CPU, creating the illusion that all apps run together. *Example:* Listening to music while typing in Word and browsing Chrome on a single-core machine.
   - **Multithreading:** Splits a single process into smaller independent `threads` that share the same memory space, making tasks inside one app faster. *Example:* In a web browser, one thread renders the page while another thread downloads a file.
   - **Multiprocessing:** Uses two or more physical CPUs or CPU cores so multiple processes run **truly in parallel** at the exact same instant. *Example:* A quad-core bank server running database queries on Core 1, encryption on Core 2, and logging on Core 3 simultaneously.

   | Feature | Multiprogramming | Multitasking | Multithreading | Multiprocessing |
   |---|---|---|---|---|
   | Main Goal | Maximize CPU use | Fast user response | Speed inside one app | True parallel speed |
   | CPUs Needed | 1 CPU | 1 CPU | 1 or more CPUs | 2+ CPUs / cores |
   | Memory Space | Separate per program | Separate per process | Shared inside process | Separate per process |
   | Switch Trigger | When a job waits for I/O | Fixed small time slice | OS/thread scheduler | Runs simultaneously |

## Deadlock & Resource Allocation (24)

1. **What is Deadlock? Given a scenery and find out the process is face deadlock sitiation?** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)]*

   Answer: A `deadlock` is a state in which a set of processes are **each waiting for a resource held by another process in the same set**, so none of them can ever move forward. They wait forever.

   The everyday picture
   ```
      Two cars meet on a one-lane bridge, facing each other.

      Car A cannot pass until Car B reverses.
      Car B cannot pass until Car A reverses.
      Neither reverses.

      Nothing moves, ever. That is a deadlock.
   ```

   **A scenario — work out whether these processes are deadlocked**
   ```
      Time 1 : P1 requests R1   ->  free, so P1 is given R1
      Time 2 : P2 requests R2   ->  free, so P2 is given R2
      Time 3 : P1 requests R2   ->  held by P2, so P1 WAITS
      Time 4 : P2 requests R1   ->  held by P1, so P2 WAITS
   ```

   Drawing the Resource Allocation Graph
   ```
         P1 ---- requests ----> R2
         ^                       |
         |                   assigned to
      assigned to                |
         |                       v
         R1 <--- requests ---- P2

      Follow the arrows:  P1 -> R2 -> P2 -> R1 -> P1

      That is a CYCLE, and with single-instance resources
      a cycle means DEADLOCK.
   ```

   **Verdict: yes, P1 and P2 are deadlocked.** P1 cannot continue until P2 releases R2, and P2 cannot continue until P1 releases R1. Neither will ever release, because neither can finish.

   Checking the four conditions against this scenario

   | Condition | Present here? |
   |---|---|
   | **Mutual exclusion** | Yes — R1 and R2 can be held by only one process at a time |
   | **Hold and wait** | Yes — P1 holds R1 while waiting for R2 |
   | **No preemption** | Yes — the OS cannot forcibly take R1 away from P1 |
   | **Circular wait** | Yes — P1 → P2 → P1 |

   All four hold at once, which is exactly what deadlock requires.

   Points to note
   - A **cycle** in a resource allocation graph proves deadlock **only when every resource has a single instance**. With multiple instances a cycle is necessary but not sufficient — you must check further with the Banker's Algorithm or the detection matrices.
   - Deadlock is not the same as `starvation`. In deadlock nobody can ever proceed; in starvation the system runs fine but one unlucky low-priority process keeps being passed over.

2. **The four conditions that are necessary for a resource deadlock to occur are mutual exclusion, hold and wait, no preemption and circular wait. Give an example to show that these conditions are not sufficient for a resource deadlock to occur.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*

   Answer: The four conditions — **mutual exclusion, hold and wait, no preemption and circular wait** — must **all hold at the same time** for a deadlock to occur. Remove any one of them and deadlock becomes impossible. That is exactly the idea behind **deadlock prevention**.

   | # | Condition | What it means | How to break it |
   |---|---|---|---|
   | 1 | **Mutual exclusion** | At least one resource can be used by only **one** process at a time | Make resources **sharable** where possible (a read-only file can be shared). Use **spooling** — e.g. no process owns the printer; everyone writes to a queue |
   | 2 | **Hold and wait** | A process holds at least one resource while waiting for another | Require a process to **request everything at once**, before it starts. Or require it to **release all it holds** before asking for more |
   | 3 | **No preemption** | A resource cannot be forcibly taken away; it is released only voluntarily | Allow **preemption** — if a process asks for something unavailable, make it release everything it already holds and try again later |
   | 4 | **Circular wait** | A closed chain exists: P1 waits for P2, P2 waits for P3, …, Pn waits for P1 | Impose a **total ordering** on resources and require that every process request them in **increasing order** only |

   Why ordering kills circular wait — the clearest of the four
   ```
      Number the resources :  R1 < R2 < R3

      Rule : a process may only request a HIGHER-numbered
             resource than the highest it already holds.

      Now a cycle is impossible. To close a circle, somewhere
      a process would have to hold R3 and ask for R1 - which
      the rule forbids.
   ```

   Which ones are practical in a real system

   | Condition | Can it realistically be removed? |
   |---|---|
   | Mutual exclusion | **Usually not.** A printer or a write lock simply cannot be shared |
   | Hold and wait | Possible, but wasteful — a process reserves resources it may not need for hours, and it can starve waiting for everything to be free at once |
   | No preemption | Possible for things whose state can be saved (CPU, memory) — **not** for a printer halfway through a page |
   | **Circular wait** | **Yes, and this is the one real systems actually use.** Ordering locks is standard practice in operating systems and databases |

   Points to note
   - The four conditions are **necessary and sufficient together**: all four → deadlock is possible; any one missing → deadlock is impossible.
   - Prevention is only one of four strategies. The others are **avoidance** (Banker's Algorithm — grant a request only if the system stays in a safe state), **detection and recovery** (let it happen, find the cycle, then kill a process or preempt a resource), and **ignorance** (the "ostrich algorithm" — assume it is rare and just reboot; this is what Windows and Linux actually do).

3. **(a) Define operating system. Why resource allocation graph used for deadlock detection?** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*

   Answer:

   **Part 1 — Definition of an operating system**
   - An `operating system` is the system software that acts as an **intermediary between the computer hardware and the user**. It manages all the machine's resources — CPU, memory, files and devices — and provides a controlled, convenient environment in which programs can run.
   - Examples: Windows, Linux, macOS, Unix, Android, iOS.

   **Part 2 — Why a Resource Allocation Graph is used for deadlock detection**

   A `Resource Allocation Graph` (RAG) turns the whole allocation state of the system into a **picture**, so that deadlock becomes a simple question: *is there a cycle?*

   ![Resource allocation graph showing processes drawn as circles and resources drawn as squares, with request edges pointing from a process to a resource it is waiting for and assignment edges pointing from a resource to the process currently holding it](images/resource-allocation-graph.webp)

   *Follow the arrows. A request edge points from a process to what it wants; an assignment edge points from a resource back to whoever holds it. If you can follow the arrows and return to where you started, the processes in that loop are each waiting on one another. (Diagram: GeeksforGeeks, "Resource Allocation Graph (RAG) in Operating System".)*

   What the graph is made of

   | Element | Drawn as | Meaning |
   |---|---|---|
   | **Process** | A **circle** | A running process |
   | **Resource** | A **square** (with a dot per instance) | A resource type |
   | **Request edge** | Arrow **process → resource** | The process is **waiting** for it |
   | **Assignment edge** | Arrow **resource → process** | The process currently **holds** it |

   Why it works for detection
   ```
      Deadlock means circular wait.
      Circular wait means: following "who waits for whom"
      brings you back to where you started.
      In a graph, that is exactly a CYCLE.

      So:  detect deadlock  ==  detect a cycle
   ```

   The rule, stated carefully

   | Situation | Conclusion |
   |---|---|
   | **No cycle** | **No deadlock** — guaranteed, in every case |
   | Cycle, and every resource has a **single instance** | **Deadlock, definitely.** A cycle is necessary *and* sufficient |
   | Cycle, but resources have **multiple instances** | **Deadlock is possible but not certain.** A cycle is necessary but not sufficient — check further with allocation and request matrices |

   Why multiple instances change things
   ```
      If resource R has 2 instances and one of them is held by
      a process OUTSIDE the cycle, that process may finish and
      release its instance - which frees somebody in the cycle
      and the loop breaks on its own.

      With only 1 instance there is no such escape.
   ```

   Points to note
   - The RAG is used for **detection**, not prevention. The system lets allocation happen, then periodically checks the graph for a cycle.
   - It is also a very effective teaching and exam tool, because it converts an abstract waiting relationship into something you can literally trace with a finger.

4. **What is Deadlock? Write Conditions for Deadlock and also write Deadlock.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*

   Answer:

   **What is deadlock**
   - A `deadlock` is a state in which a set of processes are each waiting for a resource held by another process in the same set, so **none of them can ever proceed**.

   **The four necessary conditions**

   | # | Condition | Meaning |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable — only one process can use it at a time |
   | 2 | **Hold and wait** | A process is holding at least one resource while waiting to acquire another |
   | 3 | **No preemption** | A resource cannot be forcibly taken from a process; it must be released voluntarily |
   | 4 | **Circular wait** | A closed chain of processes exists, each waiting for a resource held by the next |

   All four must hold **simultaneously**. Break any one and deadlock cannot occur.

   **Deadlock handling — the four strategies**

   | Strategy | Idea | Cost |
   |---|---|---|
   | **1. Prevention** | Design the system so that at least one of the four conditions can **never** happen | Low resource utilisation; restrictive |
   | **2. Avoidance** | Allow the conditions, but grant a request **only if the system stays in a safe state** — the **Banker's Algorithm** | Needs to know every process's maximum need in advance; heavy computation |
   | **3. Detection and recovery** | Let deadlock happen, detect it with a graph or matrix check, then recover | Recovery means killing processes or preempting resources — work is lost |
   | **4. Ignorance (Ostrich Algorithm)** | Assume deadlock is rare; do nothing, and let the user reboot | Zero overhead — which is why **Windows and Linux actually do this** |

   The Banker's Algorithm in one idea
   ```
      Before granting a request, pretend you granted it.
      Then ask: "is there still some order in which ALL
      processes can finish?"

         Yes -> the state is SAFE   -> grant the request
         No  -> the state is UNSAFE -> make the process wait
   ```

   Recovery methods, once deadlock is detected
   - **Process termination** — kill all deadlocked processes, or kill them one at a time until the cycle breaks.
   - **Resource preemption** — take a resource from one process and give it to another, then **roll back** the victim to a safe checkpoint.
   - Choosing the victim uses cost factors: how long it has run, how much it has left, how many resources it holds, and whether it can be rolled back safely.

   Points to note
   - An **unsafe state is not the same as a deadlock**. Unsafe means deadlock *might* happen; the system may still get lucky. Avoidance is conservative — it refuses to enter an unsafe state at all.
   - The one condition real systems actually attack is **circular wait**, by requiring locks to be taken in a fixed global order. The other three are too expensive or impossible to remove.

   The four conditions, drawn
   ![A resource allocation graph with processes and resources as nodes, assignment and request edges between them, and a cycle indicating deadlock](images/resource-allocation-graph.webp)

   *All **four** conditions must hold at once: **mutual exclusion** (a resource cannot be shared), **hold and wait** (a process holds one resource while requesting another), **no preemption** (a resource cannot be forcibly taken), and **circular wait** (a closed chain of processes each waiting on the next). Break any one and deadlock becomes impossible — which is exactly how prevention works. (Diagram: GeeksforGeeks, "Deadlock Detection and Recovery".)*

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

   Answer: `Circular wait` is the fourth necessary condition for deadlock. It means a **closed chain of processes exists, where each process is waiting for a resource held by the next one in the chain** — and the last one is waiting on the first.

   The formal statement
   ```
      There exists a set of waiting processes {P0, P1, ..., Pn}
      such that

         P0 is waiting for a resource held by P1
         P1 is waiting for a resource held by P2
         ...
         Pn is waiting for a resource held by P0

      The chain closes on itself, so nobody at the front of the
      queue can ever move.
   ```

   A picture with three processes
   ```
              holds R1              holds R2
         P1 ----------+        P2 ----------+
          ^           |         ^           |
          |           v         |           v
          |          waits      |          waits
          |         for R2      |         for R3
          |           |         |           |
          +-----------+---------+-----------+
                           |
                           v
                      P3 holds R3, waits for R1

      Trace it :  P1 -> P2 -> P3 -> P1       A CLOSED LOOP
   ```

   The everyday picture
   ```
      Four cars arrive at a four-way crossing at the same
      moment, and each one moves forward just far enough to
      block the car on its left.

      Every driver is waiting for the car in front to move.
      The car in front is waiting for the car in front of IT.
      The chain closes. Nobody can move. - Gridlock.
   ```

   **How circular wait is broken — resource ordering**

   This is the condition real systems actually attack, because it is the only one that can be removed cheaply.
   ```
      Step 1 : Give every resource type a number
                  R1 = 1,  R2 = 2,  R3 = 3

      Step 2 : Rule - a process may request a resource only if
               its number is HIGHER than the highest it already
               holds.

      Now trace what a cycle would need :
         somebody in the loop must hold a high-numbered
         resource and request a LOWER-numbered one.
         The rule forbids exactly that.
         -> a cycle can never form.
   ```

   Worked example of the rule in action
   ```
      WITHOUT ordering (deadlock):
         P1 : lock(A) then lock(B)
         P2 : lock(B) then lock(A)       <- opposite order
         Result : P1 holds A wants B, P2 holds B wants A. Stuck.

      WITH ordering (A < B, both must take A first):
         P1 : lock(A) then lock(B)
         P2 : lock(A) then lock(B)       <- same order
         Result : whoever gets A first finishes; the other
                  simply waits for A and never holds B. Safe.
   ```

   Points to note
   - Circular wait **implies** hold-and-wait, but the reverse is not true. A process can hold and wait without any circle forming, and then there is no deadlock.
   - In a resource allocation graph, circular wait is literally a **cycle**. With single-instance resources a cycle proves deadlock; with multiple instances it only makes deadlock possible.
   - This ordering rule is standard advice in real programming: **always acquire your mutexes in the same global order**. It is the single most effective way to avoid deadlock in multithreaded code.

7. **Give the necessary conditions for deadlock to occur. Is it possible to have deadlock involving only a single process? Explain your answer.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 422 (ET: BIBM)]*

   Answer:

   **Part 1 — The four necessary conditions**

   | # | Condition | Meaning |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable — only one process may use it at a time |
   | 2 | **Hold and wait** | A process holds at least one resource while waiting for another |
   | 3 | **No preemption** | A resource cannot be forcibly taken away; it is released only voluntarily |
   | 4 | **Circular wait** | A closed chain of waiting processes exists |

   All four must hold **at the same time**.

   **Part 2 — Is deadlock possible with only a single process?**

   **No — not under the standard definition.** The reason is the **circular wait** condition.
   ```
      Circular wait requires a CHAIN of processes:
         P0 waits for P1, P1 waits for P2, ... Pn waits for P0

      With only one process there is no second process for it
      to wait on, so no chain can close.
      -> circular wait is impossible
      -> deadlock (by the four-condition definition) is impossible
   ```

   The case people raise, and why it is not deadlock
   ```
      A single process locks a non-reentrant mutex twice:

         lock(M);
         lock(M);     <- blocks forever, waiting for ITSELF

      The process is permanently stuck, and this is a real bug
      called SELF-DEADLOCK or RECURSIVE DEADLOCK.
   ```
   - Some textbooks treat this as a **degenerate circular wait of length one** — a cycle `P → M → P` in the resource allocation graph — and so call it deadlock.
   - Most textbooks, and the standard exam answer, say **no**: deadlock is defined over a *set* of processes, and a set of one cannot form a circular wait.

   How to answer it in an exam
   ```
      "No. Circular wait requires at least two processes, so a
       single process cannot deadlock under the standard
       four-condition definition.

       The one exception sometimes cited is self-deadlock,
       where a process locks a non-reentrant resource it
       already holds - a cycle of length one. It is a genuine
       bug, but it is not deadlock in the classical sense."
   ```
   Writing both halves is the safest answer, because it shows you know the definition *and* the edge case.

   Points to note
   - The practical fix for self-deadlock is a **reentrant (recursive) mutex**, which lets the same thread lock it more than once and keeps a count.
   - Deadlock always needs **at least two processes and at least two resources**. With one resource, a process either gets it or waits — no cycle can form.

8. **Deadlock এর চারটি শর্ত লিখ।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*

   Answer: Deadlock-এর চারটি শর্ত — এই চারটিই **একসাথে** সত্য হলে তবেই deadlock ঘটতে পারে।

   | # | শর্ত | অর্থ |
   |---|---|---|
   | ১ | **Mutual Exclusion** (পারস্পরিক বর্জন) | অন্তত একটি সম্পদ এমন, যা **একবারে একটিমাত্র** প্রসেস ব্যবহার করতে পারে — ভাগাভাগি করা যায় না |
   | ২ | **Hold and Wait** (ধরে রেখে অপেক্ষা) | একটি প্রসেস অন্তত একটি সম্পদ **ধরে রেখে** আরেকটি সম্পদের জন্য **অপেক্ষা** করছে |
   | ৩ | **No Preemption** (জোর করে কেড়ে নেওয়া যায় না) | কোনো প্রসেসের কাছ থেকে সম্পদ **জোর করে নেওয়া যায় না**; সে নিজে ছাড়লে তবেই ছাড়বে |
   | ৪ | **Circular Wait** (চক্রাকার অপেক্ষা) | প্রসেসগুলোর একটি **বদ্ধ শৃঙ্খল** তৈরি হয় — P1 অপেক্ষা করে P2-র জন্য, P2 অপেক্ষা করে P3-র জন্য, … শেষেরটি অপেক্ষা করে P1-র জন্য |

   উদাহরণ দিয়ে চারটিই দেখা
   ```
      P1 প্রিন্টার ধরে আছে, স্ক্যানার চায়
      P2 স্ক্যানার ধরে আছে, প্রিন্টার চায়

      1. Mutual exclusion : প্রিন্টার একসাথে দুজন ব্যবহার করতে পারে না  ✓
      2. Hold and wait    : P1 প্রিন্টার ধরে রেখে স্ক্যানারের অপেক্ষায়     ✓
      3. No preemption    : OS জোর করে P1-র কাছ থেকে প্রিন্টার নিতে পারে না ✓
      4. Circular wait    : P1 -> P2 -> P1                              ✓

      চারটিই সত্য  ->  DEADLOCK
   ```

   প্রতিটি শর্ত ভাঙার উপায় (Deadlock Prevention)

   | শর্ত | কীভাবে ভাঙা যায় | বাস্তবে সম্ভব? |
   |---|---|---|
   | Mutual exclusion | সম্পদকে ভাগযোগ্য করা, spooling ব্যবহার | **সাধারণত না** — প্রিন্টার ভাগ করা যায় না |
   | Hold and wait | শুরুতেই সব সম্পদ একসাথে চাইতে বাধ্য করা | সম্ভব, কিন্তু অপচয়ী |
   | No preemption | জোর করে সম্পদ কেড়ে নেওয়ার অনুমতি দেওয়া | CPU ও মেমরির জন্য সম্ভব, প্রিন্টারের জন্য নয় |
   | **Circular wait** | সম্পদগুলোকে ক্রমিক নম্বর দিয়ে **ক্রমবর্ধমান ক্রমে** চাইতে বাধ্য করা | **হ্যাঁ — বাস্তবে এটিই ব্যবহৃত হয়** |

   Points to note
   - মনে রাখার সহজ সূত্র: **M-H-N-C** — Mutual exclusion, Hold and wait, No preemption, Circular wait।
   - চারটির **যেকোনো একটি** না থাকলেই deadlock অসম্ভব। এই নীতির উপরই দাঁড়িয়ে আছে deadlock prevention।

9. **What is deadlock? Draw its diagram.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*

   Answer: A `deadlock` is a permanent blocking state in which **each process in a set is waiting for a resource held by another process in the same set**, so none of them can ever proceed.

   **Diagram — the Resource Allocation Graph**
   ```
      Circles = processes        Squares = resources

           +------------------- requests ------------------+
           |                                               |
           v                                               |
        +-----+                                        +-------+
        | R1  |                                        |  P1   |
        +-----+                                        +-------+
           |                                               ^
           |                                               |
        assigned to                                     assigned to
           |                                               |
           v                                               |
        +-------+                                      +-----+
        |  P2   | -------------- requests ------------> | R2  |
        +-------+                                      +-----+

      Trace the arrows :

         P1 --requests--> R2 --assigned to--> P2
         P2 --requests--> R1 --assigned to--> P1

      -> back to P1. That is a CYCLE, so P1 and P2 are deadlocked.
   ```

   The same thing drawn more compactly
   ```
         P1  ----- wants ----->  R2
          ^                       |
          |                    held by
       held by                    |
          |                       v
         R1  <---- wants -----   P2
   ```

   What the diagram tells us

   | Element | Symbol | Meaning |
   |---|---|---|
   | Process | Circle | A running process |
   | Resource | Square | A resource type |
   | **Request edge** | Arrow process → resource | The process is **waiting** for it |
   | **Assignment edge** | Arrow resource → process | The process currently **holds** it |
   | **Cycle** | A closed loop of arrows | Circular wait — deadlock (for single-instance resources) |

   Reading the rule correctly
   - **No cycle → no deadlock**, always.
   - **Cycle + single-instance resources → deadlock, certainly.**
   - **Cycle + multiple-instance resources → deadlock is possible but not certain**, because a process outside the loop holding a spare instance may finish and release it, breaking the loop on its own.

   Points to note
   - This two-process, two-resource picture is the **minimum possible deadlock**. You need at least two processes and two resources; one of either cannot form a cycle.
   - Deadlock requires all four conditions at once — mutual exclusion, hold and wait, no preemption, and the circular wait that the cycle above makes visible.

10. **(ক) Deadlock কী? Deadlock Handling করার বিভিন্ন উপায়সমূহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 413 (ET: N/A)]*

   Answer:

   **Deadlock কী**
   - `Deadlock` হলো এমন একটি অবস্থা, যেখানে একদল প্রসেসের **প্রত্যেকে সেই দলেরই অন্য একটি প্রসেসের দখলে থাকা সম্পদের জন্য অপেক্ষা করছে** — ফলে কেউই আর কখনো এগোতে পারে না।
   ```
      P1 প্রিন্টার ধরে আছে, স্ক্যানার চায়
      P2 স্ক্যানার ধরে আছে, প্রিন্টার চায়
      -> দুজনেই চিরকাল অপেক্ষা করবে
   ```

   **Deadlock Handling-এর চারটি উপায়**

   | উপায় | মূল ধারণা | খরচ/সীমাবদ্ধতা |
   |---|---|---|
   | **১. Prevention (প্রতিরোধ)** | চারটি শর্তের অন্তত একটি যেন **কখনোই** না ঘটে, এমনভাবে সিস্টেম ডিজাইন করা | সম্পদের ব্যবহার কমে যায়, নিয়ম কড়া হয় |
   | **২. Avoidance (এড়ানো)** | শর্তগুলো থাকতে দেওয়া, কিন্তু অনুরোধ মঞ্জুর করা **কেবল তখনই যখন সিস্টেম safe state-এ থাকে** — **Banker's Algorithm** | প্রতিটি প্রসেসের সর্বোচ্চ চাহিদা আগে থেকে জানতে হয়; হিসাব ভারী |
   | **৩. Detection & Recovery (সনাক্ত ও উদ্ধার)** | deadlock ঘটতে দেওয়া, তারপর গ্রাফ বা ম্যাট্রিক্স দিয়ে সনাক্ত করে উদ্ধার করা | উদ্ধারে প্রসেস মারতে হয় — কাজ নষ্ট হয় |
   | **৪. Ignorance (উপেক্ষা)** | "Ostrich Algorithm" — ধরে নেওয়া deadlock বিরল, কিছুই না করা | কোনো overhead নেই — **Windows ও Linux বাস্তবে এটিই করে** |

   **১. Prevention — চারটি শর্তের একটি ভাঙা**

   | শর্ত | ভাঙার উপায় | বাস্তবে সম্ভব? |
   |---|---|---|
   | Mutual exclusion | সম্পদ ভাগযোগ্য করা, spooling | সাধারণত না |
   | Hold and wait | শুরুতেই সব সম্পদ একসাথে চাওয়া | সম্ভব, কিন্তু অপচয়ী |
   | No preemption | জোর করে কেড়ে নেওয়ার অনুমতি | CPU/মেমরিতে সম্ভব, প্রিন্টারে নয় |
   | **Circular wait** | সম্পদে ক্রমিক নম্বর দিয়ে ক্রমবর্ধমান ক্রমে চাওয়া বাধ্যতামূলক করা | **হ্যাঁ, বাস্তবে এটিই ব্যবহৃত** |

   **২. Avoidance — Banker's Algorithm**
   ```
      অনুরোধ মঞ্জুর করার আগে ভান করুন মঞ্জুর করে দিয়েছেন।
      তারপর প্রশ্ন করুন :
         "এখনো কি এমন কোনো ক্রম আছে, যেখানে সব প্রসেস
          একে একে শেষ করতে পারবে?"

         হ্যাঁ  ->  SAFE state   ->  অনুরোধ মঞ্জুর করুন
         না   ->  UNSAFE state ->  প্রসেসকে অপেক্ষা করান
   ```

   **৩. Detection & Recovery**
   - **সনাক্তকরণ** — Resource Allocation Graph-এ চক্র (cycle) খোঁজা, অথবা একাধিক ইনস্ট্যান্স থাকলে detection matrix চালানো।
   - **উদ্ধার দুই উপায়ে**:
     - **Process termination** — সব deadlocked প্রসেস মেরে ফেলা, অথবা একটি একটি করে মারা যতক্ষণ না চক্র ভাঙে।
     - **Resource preemption** — একটি প্রসেসের কাছ থেকে সম্পদ কেড়ে নিয়ে অন্যকে দেওয়া, এবং ভুক্তভোগী প্রসেসকে নিরাপদ checkpoint-এ **rollback** করা।
   - কাকে "শিকার" (victim) বানানো হবে তা ঠিক হয় — কত সময় চলেছে, আর কতটুকু বাকি, কতগুলো সম্পদ ধরে আছে, rollback করা যাবে কিনা — এসব বিবেচনা করে।

   Points to note
   - **Unsafe state আর deadlock এক নয়।** Unsafe মানে deadlock *হতে পারে*; হয়তো হবে না। Avoidance সতর্ক — সে unsafe state-এ ঢুকতেই দেয় না।
   - বাস্তবে সাধারণ অপারেটিং সিস্টেম deadlock নিয়ে মাথা ঘামায় না (উপায় ৪), কিন্তু **ডেটাবেস সিস্টেম অবশ্যই ঘামায়** — তারা নিয়মিত deadlock সনাক্ত করে একটি লেনদেন বাতিল (rollback) করে দেয়।

   ডেডলক সামলানোর উপায়
   ![A resource allocation graph with processes, resources and a waiting cycle](images/resource-allocation-graph.webp)

   *চারটি পদ্ধতি — **Prevention** (চারটি শর্তের একটি ভেঙে দেওয়া), **Avoidance** (Banker's algorithm দিয়ে নিরাপদ অবস্থা যাচাই করে তবেই সম্পদ দেওয়া), **Detection & Recovery** (হতে দিয়ে পরে চক্র খুঁজে একটি প্রসেস বাতিল করা), এবং **Ostrich algorithm** (উপেক্ষা করা — বাস্তবে বেশিরভাগ সাধারণ OS এটিই করে)। (Diagram: GeeksforGeeks, "Deadlock Detection and Recovery".)*

11. **What are the four necessary condition of deadlock in an operating system?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*

   Answer: The four necessary conditions are **mutual exclusion, hold and wait, no preemption and circular wait**. All four must hold **at the same time** for deadlock to occur.

   | # | Condition | Meaning | Example |
   |---|---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable — only one process can use it at a time | A printer cannot print two documents at once |
   | 2 | **Hold and wait** | A process holds at least one resource while waiting to acquire another | P1 holds the printer and waits for the scanner |
   | 3 | **No preemption** | A resource cannot be forcibly taken from a process; it must be released voluntarily | The OS cannot snatch the printer back mid-page |
   | 4 | **Circular wait** | A closed chain exists: P1 waits for P2, P2 waits for P3, …, Pn waits for P1 | P1 → P2 → P1 |

   All four shown together in one scenario
   ```
      P1 holds the PRINTER, wants the SCANNER
      P2 holds the SCANNER, wants the PRINTER

      1. Mutual exclusion : neither device can be shared       ✓
      2. Hold and wait    : P1 holds one while waiting for the other ✓
      3. No preemption    : the OS cannot take either back     ✓
      4. Circular wait    : P1 -> P2 -> P1                     ✓

      All four hold  ->  DEADLOCK
   ```

   Why "necessary" matters
   ```
      All four present  ->  deadlock is POSSIBLE
      Any one missing   ->  deadlock is IMPOSSIBLE

      This is exactly the basis of deadlock PREVENTION:
      design the system so one condition can never occur.
   ```

   A memory aid
   ```
      M - Mutual exclusion
      H - Hold and wait
      N - No preemption
      C - Circular wait

      "MHNC"  -  or remember the printer/scanner story,
                 which contains all four at once.
   ```

   Points to note
   - Strictly, the four conditions are **necessary**, and together with the right request pattern they are **sufficient** — which is why some papers say "necessary and sufficient conditions". Both wordings appear in exams; the list of four is the same either way.
   - The only one that real systems remove cheaply is **circular wait**, by numbering resources and requiring them to be requested in increasing order.

12. **(a) What is deadlock in operating system (OS)? What are the four necessary and sufficient conditions behind deadlock?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

   Answer:

   **Part 1 — What is deadlock?**
   - A `deadlock` in an operating system is a state where a set of processes are **each waiting for a resource held by another process in the same set**, so none of them can ever proceed. They remain blocked permanently.
   ```
      P1 holds R1 and requests R2
      P2 holds R2 and requests R1

      Neither will release what it holds, because neither can
      finish. Both wait forever.
   ```

   **Part 2 — The four necessary and sufficient conditions**

   | # | Condition | Meaning | Why it matters |
   |---|---|---|---|
   | 1 | **Mutual exclusion** | At least one resource can be used by only one process at a time | If everything were sharable, nobody would ever have to wait |
   | 2 | **Hold and wait** | A process holds a resource while waiting for another | If a process held nothing while waiting, its wait would block nobody else |
   | 3 | **No preemption** | A resource cannot be forcibly taken away | If the OS could snatch resources back, it could always break a jam |
   | 4 | **Circular wait** | A closed chain of waiting processes exists | Without a closed loop, somebody at the end of the chain can always finish |

   Why all four are needed **together**
   ```
      All four hold simultaneously  ->  deadlock CAN occur
      Any single one is absent      ->  deadlock CANNOT occur

      This is the whole basis of deadlock PREVENTION -
      attack one condition and the problem disappears.
   ```

   Breaking each one in practice

   | Condition | How to break it | Realistic? |
   |---|---|---|
   | Mutual exclusion | Make resources sharable; use **spooling** so no process owns the printer | Usually **not** possible |
   | Hold and wait | Require all resources to be requested at once, before starting | Possible but wasteful, and can starve a process |
   | No preemption | Make a blocked process release everything it holds and retry later | Works for CPU and memory, not for a printer mid-page |
   | **Circular wait** | Number the resources; require requests in **increasing order** only | **Yes — this is what real systems use** |

   Points to note
   - Different textbooks say "necessary" and "necessary and sufficient". The safest exam answer names the four, says they must hold **simultaneously**, and adds that removing any one prevents deadlock.
   - Keep deadlock separate from **starvation**: in deadlock nobody in the set can ever proceed; in starvation the system runs normally but one low-priority process is repeatedly passed over. Starvation can be fixed by **ageing**; deadlock cannot.

   The necessary conditions
   ![Processes and resources drawn as a resource allocation graph, with request and assignment edges forming a cycle](images/resource-allocation-graph.webp)

   *With one instance per resource type, a **cycle in the graph means deadlock**. With several instances per type a cycle is only a *possibility* of deadlock, and the Banker's algorithm is needed to decide. (Diagram: GeeksforGeeks, "Deadlock Detection and Recovery".)*

13. **(b) A system has P processes each needing a maximum of m resources and a total of r resources available. Which conditions must hold to make the system deadlock free?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*

   Answer: The system is **guaranteed deadlock-free** when

   ```
      r  >=  P x (m - 1) + 1
   ```

   where `P` = number of processes, `m` = maximum resources any one process needs, and `r` = total resources available.

   **Why this works — the worst case argument**
   ```
      Think of the WORST possible situation the system can
      reach without anybody finishing:

      Every one of the P processes has grabbed (m - 1)
      resources - that is, one short of what it needs.
      Nobody can finish. Everybody waits.

      Resources tied up in that worst case :

            P x (m - 1)

      Now add just ONE more resource to the system.
      That spare resource must go to SOME process.
      Whoever gets it now holds m resources - its full
      maximum - so it CAN finish.

      When it finishes it releases all m of its resources,
      which frees the next process, and so on down the line.

      -> Deadlock is impossible.
      -> Minimum safe total :   r = P x (m - 1) + 1
   ```

   **A worked example**
   ```
      P = 3 processes,  m = 4 resources needed by each

      Condition :  r >= 3 x (4 - 1) + 1 = 3 x 3 + 1 = 10

      Check with r = 9 (one short) :
         P1 holds 3, P2 holds 3, P3 holds 3   -> all 9 used
         Each needs a 4th. None is free. DEADLOCK.

      Check with r = 10 :
         P1 holds 3, P2 holds 3, P3 holds 3   -> 9 used
         1 resource still free -> give it to P1
         P1 now has 4, finishes, releases all 4
         -> 5 free, P2 finishes, then P3.  SAFE.
   ```

   **The general form, when processes need different amounts**

   If process `Pi` has maximum need `Si`, the sufficient condition becomes
   ```
      Sum of all Si   <   m + n

      equivalently     Sum of Si  <=  m + n - 1

      where m = total resource units, n = number of processes
   ```
   - The reasoning is identical: it guarantees that at least one process can always reach its full maximum, finish, and release everything.

   Points to note
   - This is a **sufficient** condition, not a necessary one. A system with fewer resources may still avoid deadlock if the processes happen to request politely — but with `r ≥ P(m−1)+1` it is **guaranteed** safe no matter what order requests arrive in.
   - The logic is the same one behind the **Banker's Algorithm**: make sure at least one process can always be fully satisfied, so the system can always unwind itself.

14. **Name and define characteristics properties of the Deadlock situation in a computer system.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

   Answer: The characteristic properties of a deadlock situation are the **four necessary conditions**. A system is in deadlock only when all four are present **at the same time**.

   | # | Property | Definition |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is held in a non-sharable mode — only one process may use it at a time, and any other process must wait |
   | 2 | **Hold and wait** | A process is holding at least one resource and is simultaneously waiting to acquire additional resources held by others |
   | 3 | **No preemption** | Resources cannot be forcibly removed from a process; they are released only voluntarily, after the process has finished with them |
   | 4 | **Circular wait** | A set of waiting processes {P0, P1, …, Pn} exists such that P0 waits for a resource held by P1, P1 for one held by P2, …, and Pn for one held by P0 |

   All four shown in one example
   ```
      P1 holds the PRINTER and requests the SCANNER
      P2 holds the SCANNER and requests the PRINTER

      Mutual exclusion : neither device is sharable          ✓
      Hold and wait    : each holds one while wanting another ✓
      No preemption    : the OS cannot take either back       ✓
      Circular wait    : P1 -> P2 -> P1                       ✓

      -> DEADLOCK
   ```

   Two further observable properties of a deadlocked system
   - **It is permanent.** Unlike an ordinary wait, a deadlock never resolves itself. No amount of waiting helps, because the event each process waits for can never happen.
   - **It spreads.** Any process that later requests a resource held by a deadlocked process joins the deadlock, so the blocked set grows over time.

   Deadlock compared with its two look-alikes

   | | Deadlock | Starvation | Livelock |
   |---|---|---|---|
   | Can the process ever proceed? | **Never** | Eventually, perhaps | Never, but it is not blocked |
   | Is the process blocked? | Yes, blocked | Ready, but never scheduled | **Running**, but making no progress |
   | Cause | Circular wait | Unfair priority scheduling | Processes politely yielding to each other forever |
   | Cure | Prevention, avoidance, detection | **Ageing** (slowly raise priority) | Randomised back-off |

   Points to note
   - Remember the four as **M-H-N-C**: Mutual exclusion, Hold and wait, No preemption, Circular wait.
   - The practical consequence of "all four, simultaneously" is **deadlock prevention** — remove any one condition by design and deadlock becomes impossible. The one real systems remove is circular wait, by numbering resources and requiring requests in increasing order.

15. **(b) What are the conditions for deadlock situations? Explain briefly.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*

   Answer: Four conditions must hold **simultaneously** for a deadlock to occur.

   | # | Condition | Brief explanation |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable. Only one process can use it at a time; everyone else waits. *(A printer cannot print two jobs at once.)* |
   | 2 | **Hold and wait** | A process keeps the resources it already has while asking for more. *(P1 holds the printer and waits for the scanner.)* |
   | 3 | **No preemption** | A resource cannot be snatched back. The holding process must give it up voluntarily. *(The OS cannot take the printer mid-page.)* |
   | 4 | **Circular wait** | A closed chain of waiting processes exists. *(P1 waits on P2, P2 waits on P1.)* |

   Put together
   ```
      P1 holds PRINTER, wants SCANNER
      P2 holds SCANNER, wants PRINTER

      1 ✓ neither is sharable
      2 ✓ each holds one while wanting the other
      3 ✓ neither can be taken back
      4 ✓ P1 -> P2 -> P1

      -> all four at once -> DEADLOCK
   ```

   The key rule
   ```
      All four present  ->  deadlock is possible
      Any one absent    ->  deadlock is IMPOSSIBLE
   ```
   This is the whole idea behind **deadlock prevention**: make sure, by design, that one of the four can never occur.

   Which one is actually removed in practice
   - **Circular wait**, by giving every resource a number and requiring that a process may only request resources in **increasing order**. A cycle would need somebody to hold a high number and request a lower one, which the rule forbids.
   - The other three are too costly or impossible: a printer cannot be made sharable, demanding all resources up front wastes them, and a half-printed page cannot be preempted.

   Points to note
   - Remember them as **M-H-N-C** — Mutual exclusion, Hold and wait, No preemption, Circular wait.
   - "Acquire your locks in the same global order" is this exact rule applied to real multithreaded programming, and it is the single most effective deadlock cure a programmer has.

   Drawing the conditions
   ![A resource allocation graph showing which processes hold which resources and which are waiting, with the cycle that indicates deadlock](images/resource-allocation-graph.webp)

   *Mutual exclusion, hold and wait, no preemption, circular wait — four conditions, all required simultaneously. (Diagram: GeeksforGeeks, "Deadlock Detection and Recovery".)*

16. **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). Snapshot at time T_0. Check that Request ≤ Available. Executing safety algorithm shows that sequence ⟨P_1, P_3, P_4, P_0, P_2⟩ satisfies safety requirement.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 855 (ET: N/A)]*

   Answer: *(The snapshot numbers were not printed with the question, so the standard textbook snapshot — the same one used in Q5 above — is used to verify the sequence the question gives.)*

   **The snapshot at time T₀**

   | Process | Allocation (A B C) | Max (A B C) | **Need = Max − Allocation** |
   |---|---|---|---|
   | P0 | 0 1 0 | 7 5 3 | **7 4 3** |
   | P1 | 2 0 0 | 3 2 2 | **1 2 2** |
   | P2 | 3 0 2 | 9 0 2 | **6 0 0** |
   | P3 | 2 1 1 | 2 2 2 | **0 1 1** |
   | P4 | 0 0 2 | 4 3 3 | **4 3 1** |

   ```
      Total resources : A = 10 , B = 5 , C = 7
      Total allocated : A = 7  , B = 2 , C = 5
      ---------------------------------------------
      AVAILABLE       : A = 3  , B = 3 , C = 2
   ```

   **Step 1 — check that Request ≤ Available**

   Before the safety algorithm runs at all, the Banker's Algorithm makes two checks on any incoming request:
   ```
      1. Request_i <= Need_i       (is the process asking for more
                                    than it ever declared it would?)
                                    If not -> ERROR, the process lied.

      2. Request_i <= Available    (are the resources there right now?)
                                    If not -> the process must WAIT.

      Only if BOTH pass does the system pretend to grant it and run
      the SAFETY ALGORITHM.
   ```

   **Step 2 — verify the sequence ⟨P1, P3, P4, P0, P2⟩**

   | Step | Process | Need | Available before | Need ≤ Available? | Available after it releases |
   |---|---|---|---|---|---|
   | 1 | **P1** | 1 2 2 | **3 3 2** | ✓ Yes | 3+2, 3+0, 2+0 = **5 3 2** |
   | 2 | **P3** | 0 1 1 | **5 3 2** | ✓ Yes | 5+2, 3+1, 2+1 = **7 4 3** |
   | 3 | **P4** | 4 3 1 | **7 4 3** | ✓ Yes | 7+0, 4+0, 3+2 = **7 4 5** |
   | 4 | **P0** | 7 4 3 | **7 4 5** | ✓ Yes | 7+0, 4+1, 5+0 = **7 5 5** |
   | 5 | **P2** | 6 0 0 | **7 5 5** | ✓ Yes | 7+3, 5+0, 5+2 = **10 5 7** |

   ```
      Every process's Need was covered by Available at its turn,
      and at the end Available returns to the full total (10, 5, 7).

      ->  the sequence <P1, P3, P4, P0, P2> IS a safe sequence
      ->  the system is in a SAFE STATE
   ```

   Note the release step
   ```
      When a process finishes it gives back everything it HELD -
      its ALLOCATION row, not its Need row.

      P1 held (2,0,0), so Available 3,3,2  ->  5,3,2
   ```
   Forgetting this and adding the Need instead is the commonest mistake in this question.

   **A system can have more than one safe sequence**
   - Q5 found `⟨P1, P3, P0, P2, P4⟩` and this question gives `⟨P1, P3, P4, P0, P2⟩`. **Both are valid.** The safety algorithm only has to find **one** safe sequence; it does not matter which.

   Points to note
   - **Safe state ≠ no deadlock is possible ever.** It means *there exists an order in which every process can finish*. An **unsafe** state is not a deadlock either — it merely means the system can no longer guarantee a way out, so the Banker's Algorithm refuses to enter it.
   - The algorithm's limitation is that **every process must declare its maximum need in advance**, which is unrealistic for most real programs. That is why real operating systems do not use it, while database and resource-allocation systems sometimes do.

17. **(a) What is Artificial Intelligence (AI)? What are the necessary conditions for a deadlock in an operating system?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*

   Answer:

   **Part 1 — What is Artificial Intelligence?**
   - `Artificial Intelligence` (AI) is the branch of computer science that builds machines able to perform tasks that normally require **human intelligence** — learning from experience, reasoning, understanding language, recognising images and making decisions.
   - Main sub-fields: **Machine Learning** (learning patterns from data), **Deep Learning** (neural networks with many layers), **Natural Language Processing**, **Computer Vision**, **Robotics** and **Expert Systems**.
   - Examples: ChatGPT, Google Translate, face unlock, self-driving cars, spam filters, recommendation systems.
   - Types by capability: **Narrow AI** (good at one task — all AI today), **General AI** (human-level across all tasks — not yet achieved), **Super AI** (beyond human — hypothetical).

   **Part 2 — The four necessary conditions for deadlock**

   | # | Condition | Meaning |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable — only one process may use it at a time |
   | 2 | **Hold and wait** | A process holds at least one resource while waiting to acquire another |
   | 3 | **No preemption** | A resource cannot be forcibly taken; it is released only voluntarily |
   | 4 | **Circular wait** | A closed chain of waiting processes exists — P1 waits on P2, P2 on P3, …, Pn on P1 |

   All four together
   ```
      P1 holds R1 and wants R2
      P2 holds R2 and wants R1

      Mutual exclusion ✓   Hold and wait ✓
      No preemption   ✓   Circular wait ✓   ->  DEADLOCK
   ```

   The rule to state in the exam
   ```
      All four must hold SIMULTANEOUSLY.
      Remove any one and deadlock becomes impossible.
   ```

   Points to note
   - *(The two parts of this question are unrelated — the paper combined an AI definition with an OS question. Answer each briefly and separately; do not try to connect them.)*
   - For deadlock, remember **M-H-N-C**. For AI, the safest one-line definition is "machines performing tasks that normally require human intelligence".

18. **What is Deadlock? Explain two situations where deadlock condition occurs.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*

   Answer:

   **What is deadlock**
   - A `deadlock` is a state in which a set of processes are each waiting for a resource held by another process in the same set, so **none of them can ever proceed**.

   **Situation 1 — Two processes, two resources (the classic case)**
   ```
      Process P1 : lock(Printer)  ...  then asks for Scanner
      Process P2 : lock(Scanner)  ...  then asks for Printer

      Timeline :
         t1 : P1 gets the Printer
         t2 : P2 gets the Scanner
         t3 : P1 asks for the Scanner  ->  blocked, P2 has it
         t4 : P2 asks for the Printer  ->  blocked, P1 has it

      Neither will release, because neither can finish.
      Circular wait :  P1 -> P2 -> P1
   ```
   - This is the commonest real-world deadlock, and it is caused by the two processes taking the **same two locks in opposite order**.

   **Situation 2 — Database transactions on two rows**
   ```
      Transaction T1 : UPDATE accounts SET bal=bal-500 WHERE id=1;
                       UPDATE accounts SET bal=bal+500 WHERE id=2;

      Transaction T2 : UPDATE accounts SET bal=bal-200 WHERE id=2;
                       UPDATE accounts SET bal=bal+200 WHERE id=1;

      T1 locks row 1, then wants row 2.
      T2 locks row 2, then wants row 1.

      -> Both wait forever.
   ```
   - Databases handle this differently from operating systems: a DBMS **detects** the cycle and automatically **rolls back** one transaction (the "victim"), so the other can proceed. The application just sees a "deadlock detected, transaction aborted" error and retries.

   **A third situation worth knowing — the dining philosophers**
   ```
      Five philosophers sit around a table with five chopsticks,
      one between each pair. Each needs BOTH neighbouring
      chopsticks to eat.

      If every philosopher picks up the chopstick on their left
      at the same moment, each holds one and waits for the one
      on their right - which their neighbour is holding.

      -> a perfect circular wait among five processes.
   ```

   How both situations are cured
   - **Order the resources.** If both P1 and P2 are required to take the printer *before* the scanner, no cycle can form — whoever gets the printer first simply finishes.
   - In databases, the same rule applies: **always update rows in a fixed order** (for example, by ascending primary key).

   Points to note
   - Every one of these examples is really the same bug: **two parties acquiring the same two resources in opposite order**. Spotting that pattern is enough to spot deadlock in real code.
   - Ordinary operating systems usually ignore deadlock and let the user reboot. **Databases cannot** — they detect it and roll back, because losing a transaction is far better than freezing the bank.

19. **A, B two resources. Two processes (P1 and P2) share these resources. When a process request for a resources, if that resource is free then it will be allocated with that resources. If the resources are not free then the process will halt. Now the scenario is:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 973 (ET: BUET)]*

   Answer: *(The exact request sequence was not printed with the question, so the standard two-process, two-resource scenario that this question describes is worked through below.)*

   The rules given in the question
   ```
      - A process requests a resource
      - If the resource is FREE    -> it is allocated
      - If the resource is NOT free -> the process HALTS and waits
      - Resources A and B are shared by P1 and P2
   ```

   **The deadlock sequence**
   ```
      Time   Event                                  Result
      ----   ------------------------------------   ---------------------
      t1     P1 requests A                          A is free  -> granted
      t2     P2 requests B                          B is free  -> granted
      t3     P1 requests B                          B held by P2 -> P1 HALTS
      t4     P2 requests A                          A held by P1 -> P2 HALTS

      Now:  P1 holds A, waiting for B
            P2 holds B, waiting for A

      Neither can continue, and neither will release what it
      holds, because releasing only happens when a process
      finishes.  ->  DEADLOCK
   ```

   The resource allocation graph
   ```
         P1 ---- wants ----> B
          ^                  |
          |               held by
       held by               |
          |                  v
          A <--- wants ---- P2

      Cycle :  P1 -> B -> P2 -> A -> P1     ->  deadlock confirmed
   ```

   **A sequence that does NOT deadlock, for comparison**
   ```
      t1     P1 requests A      -> granted
      t2     P1 requests B      -> granted   (P1 now has both)
      t3     P2 requests A      -> held by P1, P2 waits
      t4     P1 finishes, releases A and B
      t5     P2 gets A, then B, and finishes

      P2 waited, but it was never stuck - P1 could always
      finish. This is a WAIT, not a deadlock.
   ```
   - The lesson: **waiting is not deadlock**. Deadlock only exists when the wait can never end.

   How to prevent it here
   - **Order the resources**: require every process to request **A before B**. Then P2 can never hold B while wanting A, so the cycle cannot form.
   - Or **request both at once**: a process gets A and B together or neither, which removes hold-and-wait.

   Points to note
   - Checking for deadlock is mechanical: write down who **holds** what and who **wants** what, draw the arrows, and look for a closed loop.
   - With single-instance resources like A and B here, **a cycle is proof of deadlock** — no further checking is needed.

20. **What is Operating Systems Deadlock? কীভাবে Deadlock দূর করা যায়?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*

   Answer:

   **Deadlock কী**
   - অপারেটিং সিস্টেমে `deadlock` হলো এমন অবস্থা, যেখানে একদল প্রসেসের প্রত্যেকে সেই দলেরই অন্য একটি প্রসেসের দখলে থাকা সম্পদের অপেক্ষায় আটকে আছে — কেউই আর কখনো এগোতে পারে না।
   ```
      P1 প্রিন্টার ধরে আছে, স্ক্যানার চায়
      P2 স্ক্যানার ধরে আছে, প্রিন্টার চায়
      -> দুজনেই চিরকাল অপেক্ষা করবে
   ```
   - এর জন্য চারটি শর্ত **একসাথে** থাকতে হয় — Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait।

   **কীভাবে Deadlock দূর করা যায়**

   **১. Prevention — চারটি শর্তের একটি ভেঙে দেওয়া**

   | শর্ত | ভাঙার উপায় |
   |---|---|
   | Mutual exclusion | সম্পদকে ভাগযোগ্য করা; প্রিন্টারের জন্য **spooling** — কেউ প্রিন্টার দখল করে না, সবাই কিউতে লেখে |
   | Hold and wait | প্রসেস শুরুর আগেই **সব সম্পদ একসাথে** চাইতে বাধ্য করা, অথবা নতুন কিছু চাওয়ার আগে হাতে থাকা সব ছেড়ে দিতে বাধ্য করা |
   | No preemption | কোনো প্রসেস আটকে গেলে তার হাতের সব সম্পদ **জোর করে নিয়ে নেওয়া**, পরে আবার চেষ্টা করতে দেওয়া |
   | **Circular wait** | সম্পদগুলোকে **ক্রমিক নম্বর** দিয়ে কেবল **ক্রমবর্ধমান ক্রমে** চাইতে বাধ্য করা — বাস্তবে এটিই ব্যবহৃত হয় |

   **২. Avoidance — Banker's Algorithm**
   ```
      প্রতিটি অনুরোধের আগে ভান করুন মঞ্জুর করেছেন, তারপর দেখুন
      সব প্রসেস শেষ করার মতো কোনো নিরাপদ ক্রম (safe sequence)
      এখনো আছে কিনা।

         আছে   ->  SAFE   ->  মঞ্জুর করুন
         নেই   ->  UNSAFE ->  অপেক্ষা করান
   ```

   **৩. Detection & Recovery**
   - **সনাক্তকরণ** — Resource Allocation Graph-এ **চক্র (cycle)** খোঁজা; একাধিক ইনস্ট্যান্স থাকলে detection matrix চালানো।
   - **উদ্ধার**:
     - **Process termination** — সব deadlocked প্রসেস মেরে ফেলা, অথবা একটি একটি করে মারা যতক্ষণ না চক্র ভাঙে।
     - **Resource preemption** — একটি প্রসেস থেকে সম্পদ কেড়ে নিয়ে অন্যকে দেওয়া, এবং ভুক্তভোগীকে নিরাপদ checkpoint-এ **rollback** করা।

   **৪. Ignorance (Ostrich Algorithm)**
   - ধরে নেওয়া হয় deadlock খুব বিরল, তাই কিছুই করা হয় না — হলে ব্যবহারকারী রিবুট করবেন। কোনো overhead নেই বলেই **Windows ও Linux বাস্তবে এটিই করে**।

   Points to note
   - সবচেয়ে ব্যবহারিক সমাধান **circular wait ভাঙা** — অর্থাৎ সব প্রোগ্রামকে একই নির্দিষ্ট ক্রমে lock নিতে বাধ্য করা। মাল্টিথ্রেডেড প্রোগ্রামিংয়ে এটিই সবচেয়ে কার্যকর পরামর্শ।
   - **ডেটাবেস কখনো deadlock উপেক্ষা করে না** — তারা চক্র সনাক্ত করে একটি লেনদেন স্বয়ংক্রিয়ভাবে rollback করে দেয়, কারণ ব্যাংকের সিস্টেম জমে যাওয়ার চেয়ে একটি লেনদেন বাতিল করা অনেক ভালো।

21. **(d) Define Deadlock. Write down the necessary conditions for deadlock.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*

   Answer:

   **Definition**
   - A `deadlock` is a state in which a set of processes are **each waiting for a resource held by another process in the same set**, so none of them can ever proceed. The waiting is permanent, because the event each one waits for can never happen.

   **The four necessary conditions**

   | # | Condition | Meaning |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable — only one process may use it at a time |
   | 2 | **Hold and wait** | A process holds at least one resource while waiting to acquire another |
   | 3 | **No preemption** | A resource cannot be forcibly taken from a process; it is released only voluntarily |
   | 4 | **Circular wait** | A closed chain of waiting processes exists: P0 waits on P1, P1 on P2, …, Pn on P0 |

   All four must hold **at the same time**.

   One example containing all four
   ```
      P1 holds the PRINTER and requests the SCANNER
      P2 holds the SCANNER and requests the PRINTER

      1 ✓ neither device is sharable
      2 ✓ each holds one while waiting for the other
      3 ✓ the OS cannot take either back
      4 ✓ P1 -> P2 -> P1

      -> DEADLOCK
   ```

   The consequence worth stating
   ```
      All four present  ->  deadlock is possible
      Any one missing   ->  deadlock is IMPOSSIBLE

      This is exactly the basis of deadlock PREVENTION.
   ```

   Points to note
   - Remember the four as **M-H-N-C**.
   - The one condition real systems remove is **circular wait**, by numbering resources and requiring every process to request them in **increasing order**. A cycle would need somebody to hold a high number and ask for a lower one, which the rule forbids.

   The graph that shows it
   ![Processes and resources with allocation and request edges, forming a circular wait](images/resource-allocation-graph.webp)

   *Define deadlock as a set of processes each **holding** a resource and **waiting** for one held by another, so none can ever proceed. (Diagram: GeeksforGeeks, "Deadlock Detection and Recovery".)*

22. **Four condition of deadlock in Operating System. Suppose, n processes, P_1, P_2...P_n share m identical resource units which can be reserved and released one at a time. The maximum resources request of process P_i is S_i, where S_i>0. Which one is sufficient condition for ensuring that deadlock doesn't occur?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*

   Answer:

   **Part 1 — The four conditions of deadlock**

   | # | Condition | Meaning |
   |---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable |
   | 2 | **Hold and wait** | A process holds a resource while waiting for another |
   | 3 | **No preemption** | A resource cannot be forcibly taken away |
   | 4 | **Circular wait** | A closed chain of waiting processes exists |

   **Part 2 — The sufficient condition for this scenario**

   Given `n` processes `P1 … Pn` sharing `m` identical resource units, where process `Pi` has maximum need `Si > 0`, the system is **guaranteed deadlock-free** when

   ```
      S1 + S2 + ... + Sn   <   m + n

      equivalently         Sum of Si   <=   m + n - 1
   ```

   **Why this works**
   ```
      Think of the worst case the system can reach with
      nobody able to finish:

      Every process Pi holds (Si - 1) units - one short of
      what it needs. Nobody can complete.

      Units tied up in that worst case :

         Sum of (Si - 1)  =  Sum of Si  -  n

      For this deadlocked state to be REACHABLE, the system
      must actually have that many units:

         m  >=  Sum of Si  -  n

      So deadlock becomes IMPOSSIBLE exactly when

         m  <  Sum of Si  -  n   is FALSE
         i.e. when   Sum of Si  <  m + n

      Then at least one process must receive its full Si,
      finish, and release everything - which unblocks the
      next, and so on.
   ```

   **A worked example**
   ```
      n = 3 processes,  S1 = S2 = S3 = 4,  so Sum of Si = 12

      Condition :  12 < m + 3   ->   m > 9   ->   m >= 10

      Check m = 9 (one short) :
         P1 holds 3, P2 holds 3, P3 holds 3  -> all 9 used
         each needs a 4th, none is free      -> DEADLOCK

      Check m = 10 :
         P1 holds 3, P2 holds 3, P3 holds 3  -> 9 used
         1 unit still free -> give it to P1
         P1 reaches 4, finishes, releases all 4
         -> 5 free, P2 finishes, then P3.      SAFE
   ```

   The special case when every process needs the same amount
   ```
      If every Si = m_max, the formula reduces to the familiar

         r  >=  n x (m_max - 1) + 1

      which is the same statement written the other way round.
   ```

   Points to note
   - This is a **sufficient** condition, not a necessary one. A system with fewer units may still avoid deadlock if requests happen to arrive in a lucky order — but above the threshold it is **guaranteed** safe for every possible order.
   - The reasoning is the same one behind the **Banker's Algorithm**: as long as at least one process can always be fully satisfied, the system can always unwind itself.

23. **(b) What are the conditions for a deadlock situation?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*

   Answer: Four conditions must hold **simultaneously** for a deadlock to occur.

   | # | Condition | Meaning | Everyday example |
   |---|---|---|---|
   | 1 | **Mutual exclusion** | At least one resource is non-sharable — only one process may use it at a time | A printer cannot print two jobs at once |
   | 2 | **Hold and wait** | A process holds resources it already has while requesting more | P1 holds the printer and waits for the scanner |
   | 3 | **No preemption** | A resource cannot be snatched back; the holder must release it voluntarily | The OS cannot take the printer back mid-page |
   | 4 | **Circular wait** | A closed chain of waiting processes exists | P1 waits on P2, and P2 waits on P1 |

   The complete picture in one scenario
   ```
      P1 holds the PRINTER, wants the SCANNER
      P2 holds the SCANNER, wants the PRINTER

      1 ✓  2 ✓  3 ✓  4 ✓   ->  all four at once  ->  DEADLOCK
   ```

   The rule that matters
   ```
      All four present  ->  deadlock is possible
      Any one absent    ->  deadlock is IMPOSSIBLE
   ```
   This is the foundation of **deadlock prevention** — remove one condition by design and the problem cannot arise.

   Points to note
   - Memory aid: **M-H-N-C** — Mutual exclusion, Hold and wait, No preemption, Circular wait.
   - In practice only **circular wait** is removed, by numbering resources and requiring requests in increasing order. Mutual exclusion usually cannot be removed, requesting everything up front wastes resources, and a half-finished print job cannot be preempted.

24. **What is deadlock in an operating system? Explain its necessary conditions and methods of handling deadlocks.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: A `deadlock` is a state where two or more processes are blocked forever because each process holds a resource and waits for another resource held by a different process in the same group. Neither can finish or release what it holds.

   ![Four processes or resources stuck in a cycle illustrating how deadlock happens](images/deadlock-dbms.png)

   *A circular wait where each process holds one resource and waits for another. (Diagram: GeeksforGeeks, "Deadlock in OS".)*

   Four Necessary Conditions for Deadlock
   All four conditions must hold at the same time for a deadlock to happen:
   - **Mutual Exclusion:** At least one resource cannot be shared; only one process can use it at a time (e.g., a printer).
   - **Hold and Wait:** A process holds at least one resource while waiting to get another resource held by someone else.
   - **No Preemption:** The OS cannot forcibly take a resource away from a process; the process must release it voluntarily after finishing.
   - **Circular Wait:** A closed chain exists where $P_0$ waits for $P_1$, $P_1$ waits for $P_2$, ..., and $P_n$ waits for $P_0$.

   Methods of Handling Deadlocks
   - **1. Deadlock Prevention:** Design the system so at least one of the four conditions can never happen. For example, require a process to request all needed resources upfront (breaks Hold and Wait), or number resources and force processes to request them in increasing order (breaks Circular Wait).
   - **2. Deadlock Avoidance:** The OS checks each resource request in advance and grants it only if the system stays in a `safe state` (a state where all processes can still finish in some order). The `Banker's Algorithm` is the classic method for this.
   - **3. Deadlock Detection and Recovery:** Let deadlocks happen, run a periodic check (using a `Resource Allocation Graph` or wait-for graph) to find cycles, and recover by terminating one or more deadlocked processes or preempting resources from them.
   - **4. Deadlock Ignorance (Ostrich Algorithm):** Ignore the problem completely and assume deadlocks are rare. If one happens, the user or admin restarts the program or machine (used by Windows and Linux for general tasks).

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

   Paging against segmentation
   ![Paging dividing both logical memory and physical memory into fixed-size pages and frames, with a page table mapping one to the other](images/paging-working.webp)

   ***Paging** cuts memory into **fixed-size** blocks — pages in logical memory, frames in physical memory, mapped by a page table. It eliminates external fragmentation but leaves a little **internal** fragmentation in the last page. **Segmentation** cuts memory into **variable-size** logical units — code, data, stack — which matches how a programmer thinks, but produces **external** fragmentation. Paging is a physical view; segmentation is a logical one. (Diagram: GeeksforGeeks, "Paging in Operating System".)*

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

   Swapping and the two fragmentations
   ![Logical memory divided into fixed-size pages mapped onto physical frames by a page table](images/paging-working.webp)

   ***Swapping** moves a whole process out of main memory to the backing store and brings it back later, so more processes can share limited RAM. **Internal fragmentation** is the unused space **inside** an allocated block (the tail of the last page); **external fragmentation** is the unusable free space **between** blocks. Paging suffers the first, variable-size allocation the second. (Diagram: GeeksforGeeks, "Paging in Operating System".)*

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

    ![Memory hierarchy pyramid showing registers at the narrow top, then cache, then main memory, then secondary storage such as disks, and magnetic tape at the wide base, with speed and cost per bit falling and capacity rising as you move down](images/memory-hierarchy-gfg.webp)

    *Read the pyramid top to bottom: capacity and access time both **increase**, while cost per bit and frequency of access both **decrease**. The whole design exists to give the CPU something close to register speed at something close to disk cost. (Diagram: GeeksforGeeks, "Memory Hierarchy Design and its Characteristics".)*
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

    ![Diagram of paging showing a process's logical memory divided into fixed-size pages, physical memory divided into frames of the same size, and a page table mapping each page number to the frame that currently holds it](images/paging-working.webp)

    *Any page can sit in any free frame — they do not have to be next to each other. That single freedom is what removes external fragmentation and makes demand paging possible. (Diagram: GeeksforGeeks, "Paging in Operating System".)*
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
    ```
          Process references a page
                    |
                    v
             +----------------+
             | Valid bit = 1 ?|
             +----------------+
                |          |
            YES |          | NO
                v          v
          +-----------+  +--------------------------+
          | Access the|  | PAGE FAULT - trap to OS  |
          | frame     |  +--------------------------+
          | (done)    |              |
          +-----------+              v
                           +--------------------+
                           | Free frame         |
                           | available ?        |
                           +--------------------+
                              |             |
                          YES |             | NO
                              |             v
                              |   +-----------------------------+
                              |   | Choose a VICTIM page.       |
                              |   | If it is DIRTY, write it    |
                              |   | back to disk first.         |
                              |   +-----------------------------+
                              |             |
                              v             v
                           +--------------------------------+
                           | Read the required page from    |
                           | disk into the frame            |   <- slowest step
                           +--------------------------------+
                                         |
                                         v
                           +--------------------------------+
                           | Update the page table,         |
                           | set valid bit = 1              |
                           +--------------------------------+
                                         |
                                         v
                           +--------------------------------+
                           | RESTART the faulting           |
                           | instruction - now it succeeds  |
                           +--------------------------------+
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

   Demand paging
   ![Pages loaded from disk into physical frames only when referenced, with the page table marking which pages are resident](images/paging-working.webp)

   *Demand paging loads a page **only when it is actually referenced**. A reference to a non-resident page raises a **page fault**, the OS fetches the page, updates the page table and restarts the instruction. The whole program never needs to be in memory at once — which is what makes virtual memory possible. (Diagram: GeeksforGeeks, "Paging in Operating System".)*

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

    ```
                         +-----------+
                         |   READY   |<------------------+
                         +-----------+                   |
                           |       ^                     |
                 dispatch  |       | time slice over     | I/O done
                           v       |                     |
                         +-----------+                   |
                         |  RUNNING  |                   |
                         +-----------+                   |
                               |                         |
                               | I/O request             |
                               v                         |
                         +-----------+                   |
                         |  BLOCKED  |-------------------+
                         +-----------+

                     swap out |    ^ swap in
                              v    |        (medium-term scheduler)
                         +---------------+
                         |   SUSPENDED   |
                         +---------------+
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

    ![Diagram of address translation showing a logical address split into a page number and an offset, the page number being looked up in the page table to find a frame number, and the frame number combined with the offset to form the physical address, with a Translation Look-aside Buffer caching recent translations](images/page-table-tlb.webp)

    *The offset passes through untouched; only the page number is translated. The TLB sits in front of the page table so that a repeated translation costs no extra memory access at all. (Diagram: GeeksforGeeks, "Paging in Operating System".)*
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

   What a page table does
   ![A page table translating each logical page number into a physical frame number, with the TLB caching the most recent translations](images/page-table-tlb.webp)

   *A logical address splits into **page number + offset**. The page number indexes the page table to find a **frame number**; the offset is carried across unchanged. Because that lookup would double every memory access, a small associative cache — the **TLB** — holds the most recent translations. (Diagram: GeeksforGeeks, "Page Table Entries in Page Table".)*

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

   Answer: `Thrashing` is a state in which the system spends **most of its time swapping pages between memory and disk instead of executing instructions**. The CPU looks busy, the disk looks busy, and almost no useful work gets done.

   **How it occurs in a demand-paged system**

   The cause is **locality**. A `locality` is the small group of pages a program is actively using at any moment — its `working set`. Demand paging works well only while each process's working set fits in the frames it has been given.
   ```
      1. Too many processes are admitted
         (high degree of multiprogramming)
                      |
                      v
      2. Each process gets FEWER FRAMES than its working set
                      |
                      v
      3. Every process faults constantly - the page it needs
         was just evicted to make room for somebody else
                      |
                      v
      4. Processes spend their time BLOCKED on disk I/O,
         not running
                      |
                      v
      5. CPU utilisation DROPS
                      |
                      v
      6. The scheduler sees idle CPU and thinks
         "I should admit MORE processes"
                      |
                      +---> back to step 1,  WORSE each time
   ```
   That feedback loop at step 6 is what makes thrashing so destructive — the system's own attempt to fix the problem is what deepens it.

   **Impact on CPU utilisation and performance**
   ```
      CPU
      utilisation
         ^
     100%|           ______
         |          /      \
         |         /        \         <-- the cliff
         |        /          \
         |       /            \_____________
         |      /                 thrashing
         +-----------------------------------> degree of
                                                multiprogramming

      Up to a point, more processes = better CPU use.
      Past the peak, CPU utilisation COLLAPSES.
   ```

   | Effect | What happens |
   |---|---|
   | **CPU utilisation** | Falls sharply — processes are blocked on disk, not running |
   | **Throughput** | Approaches zero |
   | **Response time** | Becomes enormous; the system appears frozen |
   | **Disk activity** | Extremely high — but it is all paging, not useful I/O |
   | **Page fault rate** | Very high and rising |

   **How thrashing is handled**

   | Technique | How it works |
   |---|---|
   | **Working Set Model** | Track each process's working set `WSSᵢ` — the pages it used in the last Δ references. Let `D = Σ WSSᵢ`. If `D > m` (available frames), thrashing occurs; if `D ≤ m`, it does not. Give each process enough frames to hold its working set, and suspend processes if the total does not fit |
   | **Page Fault Frequency (PFF)** | Set an upper and a lower fault-rate limit per process. Fault rate above the upper limit → **give it more frames**. Below the lower limit → **take frames away**. If no free frames remain, **suspend** some processes |
   | **Reduce the degree of multiprogramming** | Swap whole processes out to disk so the remaining ones each get enough frames |
   | **Add more RAM** | The direct hardware fix |
   | **Use a better replacement algorithm** | LRU beats FIFO at keeping the working set resident |

   Points to note
   - Thrashing is **not a hardware fault**. The machine is working perfectly; it is simply overloaded past the point where demand paging can cope.
   - The telltale sign on a real computer is the hard disk running constantly while everything feels frozen — the system is paging, not computing. Closing a few applications usually fixes it immediately, which is exactly "reducing the degree of multiprogramming" by hand.

   Thrashing
   ![Virtual memory with pages being moved between disk and physical frames as processes reference them](images/virtual-memory.webp)

   *Thrashing is the state in which the system spends more time **swapping pages** than executing instructions. It begins when the total working set of the running processes exceeds physical memory: every process faults, steals a frame from another, and causes that one to fault in turn. CPU utilisation collapses — and if the OS responds by admitting *more* processes, it gets worse. Cures: the **working-set model**, page-fault-frequency control, suspending processes, or simply adding RAM. (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*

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

   Answer: **6 page faults.**

   Given
   ```
      Reference string : 4, 7, 6, 1, 2, 7, 2
      Frames           : 3   (initially empty)
      Algorithm        : LRU - evict the page that has gone
                         UNUSED for the longest time
   ```

   Step by step

   | Step | Ref | Frames after | Hit/Fault | Which page was evicted and why |
   |---|---|---|---|---|
   | 1 | **4** | 4, –, – | **Fault** | Frame was empty |
   | 2 | **7** | 4, 7, – | **Fault** | Frame was empty |
   | 3 | **6** | 4, 7, 6 | **Fault** | Frame was empty — frames now full |
   | 4 | **1** | 7, 6, 1 | **Fault** | Evict **4** — it was used longest ago (step 1) |
   | 5 | **2** | 6, 1, 2 | **Fault** | Evict **7** — least recently used (step 2) |
   | 6 | **7** | 1, 2, 7 | **Fault** | Evict **6** — least recently used (step 3) |
   | 7 | **2** | 1, 2, 7 | **Hit** | 2 is still resident, loaded at step 5 |

   Working it on paper
   ```
      Ref  :  4   7   6   1   2   7   2
      -----------------------------------
      F1   :  4   4   4   7   6   1   1
      F2   :  -   7   7   6   1   2   2
      F3   :  -   -   6   1   2   7   7
      -----------------------------------
      Result: F   F   F   F   F   F   H

      Page faults = 6      Hits = 1
   ```

   Why page 7 faults again at step 6
   - After step 4 the recency order (oldest first) was `7, 6, 1`. At step 5 the least recently used was **7**, so 7 was thrown out to make room for 2. One step later the program asks for 7 again — but it has just been evicted, so it must be read back from disk.
   - This is a common pattern and the reason LRU is not perfect: it looks only at the **past**, never the future.

   The same string under other algorithms, for comparison

   | Algorithm | Faults |
   |---|---|
   | **LRU** | **6** |
   | FIFO | 6 (same here, because little reuse occurs) |
   | Optimal | 5 — at step 5 it would evict **6**, which is never used again, keeping 7 resident |

   Points to note
   - Always write out the **frame table row by row**. Most marks in these questions are lost to arithmetic slips, not to misunderstanding the algorithm.
   - **The first references into empty frames always count as faults.** Forgetting this is the commonest error — the answer here is 6, not 3.

5. **Why virtual memory needed?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 477 (ET: N/A)]*

   Answer: Virtual memory is needed because **programs are bigger than RAM, and there are more of them than RAM can hold at once**. It lets the computer pretend it has far more memory than it physically does, by keeping on disk whatever is not needed right now.

   The five reasons, in order of importance

   | # | Reason | Explanation |
   |---|---|---|
   | 1 | **Run programs larger than physical RAM** | A 4 GB program can run on a 2 GB machine, because only the parts currently in use are kept in RAM |
   | 2 | **Run more programs at once** | Each process needs only its active pages in memory, so many processes fit together. This raises the degree of multiprogramming and CPU utilisation |
   | 3 | **Process isolation and protection** | Every process gets its own private address space. Process A literally cannot name an address belonging to process B |
   | 4 | **Easier programming** | The programmer writes code as if memory were one large continuous block, and never has to manage overlays by hand |
   | 5 | **Less external fragmentation** | Memory is handed out in fixed-size pages, so the awkward gaps left by variable-size allocation disappear |

   How it works — demand paging
   ```
      A program's address space is cut into fixed-size PAGES.
      Physical RAM is cut into FRAMES of the same size.

      Only the pages actually being used are loaded into frames.
      Everything else waits on disk in the SWAP area.

         Virtual memory (program's view)     Physical RAM
         +----------+                        +----------+
         | page 0   | ---------------------> | frame 3  |
         | page 1   |      on disk           +----------+
         | page 2   | ---------------------> | frame 0  |
         | page 3   |      on disk           +----------+
         | page 4   | ---------------------> | frame 7  |
         +----------+                        +----------+

      When the program touches a page that is NOT in RAM,
      the hardware raises a PAGE FAULT, and the OS fetches
      that page from disk into a free frame.
   ```

   The cost — and why it is still worth it

   | Advantage | Disadvantage |
   |---|---|
   | Programs larger than RAM can run | Disk is **thousands of times slower** than RAM |
   | More programs run at once | Too much paging causes **thrashing** |
   | Processes are isolated from each other | The OS becomes more complex |
   | No need to buy more RAM immediately | Risk of data loss if power fails mid-transfer |

   Points to note
   - On Windows the disk area used is the **pagefile**; on Linux it is the **swap partition** or swap file. Both are the same idea.
   - **Hard real-time systems deliberately switch virtual memory off.** A page fault takes an unpredictable amount of time, and unpredictable timing is exactly what a real-time system cannot tolerate.

6. **Consider page reference string 1, 3, 0, 3, 5, 6, 3 with 3 page frames. Find the number of page faults.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*

   Answer: **6 page faults using FIFO** (and **5** using LRU — the question does not say which algorithm, so both are worked below).

   Given
   ```
      Reference string : 1, 3, 0, 3, 5, 6, 3
      Frames           : 3   (initially empty)
   ```

   **(a) FIFO — evict the page that arrived first**

   | Step | Ref | Frames after | Hit/Fault | Evicted |
   |---|---|---|---|---|
   | 1 | **1** | 1, –, – | Fault | — |
   | 2 | **3** | 1, 3, – | Fault | — |
   | 3 | **0** | 1, 3, 0 | Fault | — (frames now full) |
   | 4 | **3** | 1, 3, 0 | **Hit** | — |
   | 5 | **5** | 3, 0, 5 | Fault | **1** (oldest arrival) |
   | 6 | **6** | 0, 5, 6 | Fault | **3** (next oldest) |
   | 7 | **3** | 5, 6, 3 | Fault | **0** (next oldest) |

   ```
      Ref  :  1   3   0   3   5   6   3
      -----------------------------------
      F1   :  1   1   1   1   3   0   5
      F2   :  -   3   3   3   0   5   6
      F3   :  -   -   0   0   5   6   3
      -----------------------------------
      Result: F   F   F   H   F   F   F

      FIFO page faults = 6
   ```

   **(b) LRU — evict the page unused for the longest time**

   | Step | Ref | Frames after | Hit/Fault | Evicted |
   |---|---|---|---|---|
   | 1 | **1** | 1, –, – | Fault | — |
   | 2 | **3** | 1, 3, – | Fault | — |
   | 3 | **0** | 1, 3, 0 | Fault | — |
   | 4 | **3** | 1, 3, 0 | **Hit** | — (3 becomes most recent) |
   | 5 | **5** | 3, 0, 5 | Fault | **1** (used at step 1, longest ago) |
   | 6 | **6** | 3, 5, 6 | Fault | **0** (used at step 3) |
   | 7 | **3** | 3, 5, 6 | **Hit** | — (3 was refreshed at step 4) |

   ```
      LRU page faults = 5
   ```

   Why LRU does better here
   - At step 6 FIFO throws out page **3** simply because it arrived early — even though 3 had just been used at step 4. LRU keeps it, and is rewarded with a hit at step 7.
   - This is exactly the weakness FIFO is known for: **it ignores how recently a page was actually used.**

   Points to note
   - If the algorithm is not stated, **FIFO is the usual default**, but write both and say which you assumed — that protects the mark either way.
   - FIFO also suffers from **Bélády's anomaly**: adding more frames can sometimes *increase* the number of faults. LRU and Optimal never do this, because they are `stack algorithms`.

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

   Physical against virtual
   ![Virtual memory mapping a large logical address space onto a smaller physical memory, with the remainder held on disk and brought in on demand](images/virtual-memory.webp)

   ***Physical memory** is the real RAM chips, limited and expensive. **Virtual memory** is the illusion the OS creates: each process sees a large private address space, while only the pages actually in use occupy frames and the rest sit on disk. Advantages: run programs larger than RAM, run more processes at once, and isolate processes from each other. Cost: page faults, and disk is far slower than RAM. (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*

8. **(c) Define paging and trashing in the context of OS.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

   Answer:

   **Paging**
   - `Paging` is a memory-management scheme that cuts a process's logical memory into fixed-size blocks called **pages**, and physical memory into blocks of the same size called **frames**. Any page can be loaded into any free frame.
   ```
      Logical address  =  [ page number | offset ]
      Physical address =  [ frame number| offset ]

      The PAGE TABLE maps each page number to a frame number.
   ```
   - **Why it matters:** a process no longer needs one big continuous block of memory. That removes `external fragmentation` completely, and it is what makes virtual memory possible.
   - **The cost:** `internal fragmentation` — the last page of a process is usually not completely full, so a little space in that final frame is wasted.

   **Thrashing**
   - `Thrashing` is a state where the system spends **more time swapping pages in and out than executing instructions**. Useful work almost stops.
   ```
      Too many processes admitted
             -> each gets fewer frames than its working set
             -> constant page faults
             -> processes blocked on disk, not running
             -> CPU utilisation DROPS
             -> scheduler admits MORE processes to fill the idle CPU
             -> the problem gets WORSE
   ```
   - The last step is what makes thrashing so damaging: the system's own correction deepens the problem.

   How the two relate

   | | Paging | Thrashing |
   |---|---|---|
   | What it is | A **technique** the OS uses | A **problem** that technique can run into |
   | Good or bad | Good — it makes virtual memory work | Bad — performance collapses |
   | Cause | Designed in deliberately | Over-commitment of memory |
   | Measured by | Page table size, fragmentation | **Page fault rate**, CPU utilisation |

   Fixing thrashing

   | Technique | How it works |
   |---|---|
   | **Working Set Model** | Give each process enough frames to hold the pages it used in the last Δ references. If the total demand exceeds the available frames, suspend some processes |
   | **Page Fault Frequency (PFF)** | Watch each process's fault rate. Too high → give it more frames. Too low → take some away. No frames left → suspend a process |
   | Reduce multiprogramming | Swap whole processes out so the rest get enough memory |
   | Add RAM | The direct hardware fix |

   Points to note
   - The spelling in the question, "trashing", is a very common slip — the correct term is **thrashing**, from the sound of a hard disk thrashing back and forth.
   - A simple way to recognise thrashing on a real machine: the disk light is on constantly while the screen is frozen. The CPU is not overloaded; **memory** is.

9. **What is page fault in computing systems? What does it occur?** *[BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*

   Answer: A `page fault` is a **trap raised by the hardware (the MMU) when a process accesses a page that is not currently in a physical RAM frame**. It is not an error — it is the normal mechanism by which demand paging brings pages in.

   When it occurs
   ```
      Process accesses a virtual address
                |
                v
      The MMU looks the page up in the PAGE TABLE
                |
         +------+------+
         |             |
      present bit    present bit
         = 1            = 0
         |             |
         v             v
      Access       PAGE FAULT
      proceeds     -> the OS takes over
      normally
   ```

   **The exact steps the OS takes**

   | # | Step | What happens |
   |---|---|---|
   | 1 | **Trap to the kernel** | The CPU switches to kernel mode and saves the program counter, registers and processor state |
   | 2 | **Validate the access** | Does this address really belong to the process? If not → **segmentation fault**, and the process is killed |
   | 3 | **Locate the page** | Find it on disk — in the swap area, the page file, or the executable itself |
   | 4 | **Allocate a frame** | Use a free frame if one exists. Otherwise run a **page replacement algorithm** to pick a victim. If the victim is **dirty** (modified), write it back to disk first |
   | 5 | **Disk I/O** | Read the required page from disk into the frame. **This is by far the slowest step** |
   | 6 | **Update the page table** | Write in the frame number and set the **present bit to 1** |
   | 7 | **Restart the instruction** | Restore the saved state and re-execute the faulting instruction — this time it succeeds |

   **Minor versus major page fault**

   | | Minor (soft) fault | Major (hard) fault |
   |---|---|---|
   | Is the page in RAM? | **Yes**, but the page table lacks the mapping | **No** — it must be fetched from disk |
   | Disk access needed? | **No** | **Yes** |
   | Speed | Very fast — just fix the mapping | Slow — the process waits for disk I/O |
   | Typical cause | Shared library already loaded by another process; a page on the free list | First touch of a page; a page that was swapped out |

   Why page faults are expensive
   ```
      RAM access  : about 100 nanoseconds
      Disk access : about 10 milliseconds

      A major page fault is roughly 100,000 times slower
      than a normal memory access.

      Effective Access Time  =  (1 - p) x m  +  p x s

         p = page fault rate
         m = memory access time
         s = page fault service time

      Even a fault rate of 1 in 1000 can double the average
      access time - which is why the fault rate must be kept
      extremely low.
   ```

   Points to note
   - A page fault is **normal and expected**; a segmentation fault is an **error**. The first means "fetch it from disk"; the second means "you have no right to that address".
   - If the page fault rate stays very high, the system enters **thrashing**, where it does almost nothing but page in and out.

   Where a page fault comes from
   ![A page table marking which pages are present in physical memory, with absent pages fetched from disk on reference](images/page-table-tlb.webp)

   *A **page fault** is not an error — it is a normal interrupt raised when a referenced page is not in a frame. The OS finds a free frame (or evicts one by a replacement policy), reads the page from disk, updates the page table and restarts the faulting instruction. (Diagram: GeeksforGeeks, "Page Table Entries in Page Table".)*

10. **Write short note on Virtual Memory and Cache memory.** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*

   Answer:

   **Virtual Memory**
   - A memory-management technique in which **part of the hard disk is used as an extension of RAM**, so programs can be larger than the physical memory and more of them can run at once.
   - Each process is given its own large, continuous-looking **virtual address space**. The `MMU` (Memory Management Unit) translates virtual addresses to physical ones using a **page table**.
   - Only the pages actually in use are kept in RAM — this is called **demand paging**. The rest wait on disk in the `swap` area (Windows: *pagefile*; Linux: *swap partition*).
   - Touching a page that is not in RAM raises a **page fault**, and the OS fetches it from disk.
   - Too much of this causes **thrashing**, where the system swaps more than it computes.

   | Advantages | Disadvantages |
   |---|---|
   | Programs bigger than RAM can run | Disk is thousands of times slower than RAM |
   | More programs run at once | Risk of thrashing |
   | Processes are isolated from one another | Makes the OS more complex |
   | Removes external fragmentation | Data loss risk if power fails mid-transfer |

   **Cache Memory**
   - A **very fast but small** memory placed between the CPU and main memory, holding the data and instructions that have been used most recently and most often.
   - Built from `SRAM`, which is far faster than the `DRAM` used for main memory — and far more expensive, which is why there is so little of it.
   ```
      CPU wants data
          |
          +--> found in cache ?  YES -> CACHE HIT   (fast)
          |
          +--> NO  -> CACHE MISS -> fetch from RAM  (slow)
                      and copy it into the cache

      Levels :  L1  - smallest and fastest, inside each CPU core
                L2  - medium
                L3  - largest, shared by all cores
   ```
   - It works because of the **principle of locality**: programs tend to reuse the same data (temporal locality) and data stored near it (spatial locality).

   **The relationship between the two — worth stating in an exam**
   ```
      Both exist to bridge a SPEED GAP, but in opposite directions:

      CACHE          : puts a small FAST memory in FRONT of
                       slower RAM          (speed problem)

      VIRTUAL MEMORY : puts a large SLOW disk BEHIND
                       expensive RAM       (capacity problem)
   ```

   Where they sit in the hierarchy
   ```
      Registers   <- fastest, smallest, costliest
      Cache  L1 / L2 / L3
      Main memory (RAM)
      Virtual memory (disk swap)
      Secondary storage (HDD / SSD)   <- slowest, largest, cheapest
   ```

   Points to note
   - Cache is managed entirely by **hardware** and is invisible to the programmer. Virtual memory is managed by the **operating system**, with hardware help from the MMU.
   - Both rely on the same underlying idea — **locality of reference**. Without it, neither would work.

11. **(ii) Virtual Memory এর প্রয়োজনীয়তা কি ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*

   Answer: ভার্চুয়াল মেমরির প্রয়োজন মূলত দুটি কারণে — **প্রোগ্রামগুলো RAM-এর চেয়ে বড়**, এবং **একসাথে এত প্রোগ্রাম চালাতে হয় যে সবগুলো RAM-এ আঁটে না**।

   কারণগুলো বিস্তারিত

   | # | প্রয়োজনীয়তা | ব্যাখ্যা |
   |---|---|---|
   | ১ | **RAM-এর চেয়ে বড় প্রোগ্রাম চালানো** | ২ গিগাবাইট RAM-এর মেশিনে ৪ গিগাবাইটের প্রোগ্রাম চলতে পারে, কারণ যে অংশটুকু এই মুহূর্তে দরকার কেবল সেটুকুই RAM-এ থাকে |
   | ২ | **একসাথে বেশি প্রোগ্রাম চালানো** | প্রতিটি প্রসেসের শুধু সক্রিয় পেজগুলো RAM-এ লাগে, তাই অনেক প্রসেস একসাথে আঁটে — ফলে CPU-র ব্যবহার বাড়ে |
   | ৩ | **প্রসেসগুলোকে আলাদা রাখা (isolation)** | প্রতিটি প্রসেস নিজস্ব ঠিকানা-জগৎ পায়; এক প্রসেস অন্যের মেমরির ঠিকানা উচ্চারণই করতে পারে না |
   | ৪ | **প্রোগ্রামিং সহজ করা** | প্রোগ্রামার ধরে নিতে পারেন মেমরি একটিমাত্র বিশাল অবিচ্ছিন্ন ব্লক; হাতে করে overlay সামলাতে হয় না |
   | ৫ | **External fragmentation দূর করা** | মেমরি নির্দিষ্ট মাপের পেজে ভাগ করে দেওয়া হয়, তাই এলোমেলো ফাঁকা জায়গার সমস্যা থাকে না |

   কীভাবে কাজ করে — Demand Paging
   ```
      প্রোগ্রামের মেমরি  ->  নির্দিষ্ট মাপের PAGE-এ ভাগ
      ভৌত RAM          ->  একই মাপের FRAME-এ ভাগ

      শুধু ব্যবহৃত পেজগুলোই RAM-এ আনা হয়।
      বাকিটা ডিস্কের swap এলাকায় থাকে।

      যে পেজ RAM-এ নেই তাকে স্পর্শ করলে  ->  PAGE FAULT
      তখন OS সেই পেজ ডিস্ক থেকে এনে একটি ফ্রেমে বসায়।
   ```

   সুবিধা ও অসুবিধা

   | সুবিধা | অসুবিধা |
   |---|---|
   | RAM-এর চেয়ে বড় প্রোগ্রাম চলে | ডিস্ক RAM-এর চেয়ে হাজার গুণ ধীর |
   | একসাথে বেশি প্রোগ্রাম চলে | বেশি পেজিং হলে **thrashing** হয় |
   | প্রসেসগুলো পরস্পর থেকে সুরক্ষিত | অপারেটিং সিস্টেম জটিল হয় |
   | অবিলম্বে বেশি RAM কেনার দরকার পড়ে না | স্থানান্তরের সময় বিদ্যুৎ গেলে তথ্য হারানোর ঝুঁকি |

   Points to note
   - উইন্ডোজে এর নাম **pagefile**, লিনাক্সে **swap partition** — দুটোই একই ধারণা।
   - **হার্ড রিয়েল-টাইম সিস্টেমে ভার্চুয়াল মেমরি ইচ্ছে করেই বন্ধ রাখা হয়**, কারণ page fault কখন কত সময় নেবে তা আগে থেকে বলা যায় না — আর সময়ের অনিশ্চয়তাই রিয়েল-টাইম সিস্টেমের সবচেয়ে বড় শত্রু।

   কেন ভার্চুয়াল মেমরি দরকার
   ![Virtual memory giving each process a large address space backed partly by RAM and partly by disk](images/virtual-memory.webp)

   *তিনটি কারণ — RAM-এর সীমা ছাড়িয়ে বড় প্রোগ্রাম চালানো, একসঙ্গে বেশি প্রসেস চালিয়ে CPU-র ব্যবহার বাড়ানো, এবং প্রতিটি প্রসেসকে আলাদা ঠিকানা-পরিসর দিয়ে **সুরক্ষা ও বিচ্ছিন্নতা** নিশ্চিত করা। (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*

12. **A system uses 3 page frames for storing process pages in main memory. It uses the Least Recently Used (LRU) page replacement policy. Assume that all the page frames are initially empty. What is the total number of page faults that will occur while processing the page reference string given below? 4, 7, 6, 1, 7, 6, 1, 2, 7, 2.** *[BPDB Assistant Engineer (CSE) 2021 compact it 817 (ET: BUET)]*

   Answer: **6 page faults.**

   Given
   ```
      Reference string : 4, 7, 6, 1, 7, 6, 1, 2, 7, 2
      Frames           : 3   (initially empty)
      Algorithm        : LRU - evict the page unused for
                         the longest time
   ```

   Step by step

   | Step | Ref | Frames after | Hit/Fault | Evicted and why |
   |---|---|---|---|---|
   | 1 | **4** | 4, –, – | **Fault** | Frame empty |
   | 2 | **7** | 4, 7, – | **Fault** | Frame empty |
   | 3 | **6** | 4, 7, 6 | **Fault** | Frame empty — now full |
   | 4 | **1** | 7, 6, 1 | **Fault** | Evict **4**, used longest ago (step 1) |
   | 5 | **7** | 7, 6, 1 | **Hit** | 7 refreshed |
   | 6 | **6** | 7, 6, 1 | **Hit** | 6 refreshed |
   | 7 | **1** | 7, 6, 1 | **Hit** | 1 refreshed |
   | 8 | **2** | 6, 1, 2 | **Fault** | Evict **7** — of {7,6,1} it was used earliest (step 5) |
   | 9 | **7** | 1, 2, 7 | **Fault** | Evict **6** — used at step 6, now the oldest |
   | 10 | **2** | 1, 2, 7 | **Hit** | 2 loaded at step 8, still resident |

   Worked on paper
   ```
      Ref  :  4   7   6   1   7   6   1   2   7   2
      --------------------------------------------------
      F1   :  4   4   4   7   7   7   7   6   1   1
      F2   :  -   7   7   6   6   6   6   1   2   2
      F3   :  -   -   6   1   1   1   1   2   7   7
      --------------------------------------------------
      Result: F   F   F   F   H   H   H   F   F   H

      Page faults = 6      Hits = 4
   ```

   The step that decides the answer — step 8
   - After step 7 all three pages 7, 6 and 1 are resident. Their **last use** times are: 7 at step 5, 6 at step 6, 1 at step 7.
   - The least recently used is therefore **7**, so 7 is evicted — and one step later the program asks for 7 again, causing another fault.
   - Tracking **last-use order**, not arrival order, is the whole of LRU. Getting this one step wrong changes the final answer.

   Points to note
   - Always keep a running **recency list** beside the frame table. Writing "order: 7, 6, 1 (oldest → newest)" at each step makes step 8 obvious and prevents the usual mistake of evicting by arrival time (which would be FIFO).
   - The first three references into empty frames **always count as faults**, so the answer is 6, not 3.

13. **Briefly explain the concept of ‘Thrashing’ in terms of OS.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 822 (ET: BUET)]*

   Answer: `Thrashing` is a state in which the operating system spends **more time swapping pages between memory and disk than actually executing processes**. The machine is extremely busy but gets almost nothing done.

   How it happens
   ```
      1. Too many processes are admitted
         (the degree of multiprogramming is too high)
                 |
                 v
      2. Each process gets FEWER FRAMES than its working set
                 |
                 v
      3. Constant page faults - the page needed now was just
         evicted to make room for somebody else
                 |
                 v
      4. Processes sit BLOCKED waiting for disk, not running
                 |
                 v
      5. CPU utilisation DROPS
                 |
                 v
      6. The scheduler sees an idle CPU and admits MORE
         processes to "keep it busy"
                 |
                 +----> back to step 1, and worse each time
   ```
   Step 6 is what makes thrashing so damaging — **the system's own attempt to fix it makes it worse**.

   What it looks like

   | Symptom | Why |
   |---|---|
   | CPU utilisation collapses | Processes are blocked on disk, not computing |
   | Disk runs constantly | All that I/O is paging, not useful work |
   | Response time becomes enormous | Every memory access may need a disk read |
   | Page fault rate very high | The working sets do not fit |

   How it is handled

   | Technique | How it works |
   |---|---|
   | **Working Set Model** | Track `WSSᵢ`, the pages each process used in its last Δ references. If `Σ WSSᵢ > m` (available frames), thrashing occurs — so suspend processes until it fits |
   | **Page Fault Frequency (PFF)** | Set an upper and lower fault-rate bound per process. Above the upper bound → give it more frames; below the lower bound → take some away; no frames left → suspend a process |
   | Reduce multiprogramming | Swap whole processes out so the remaining ones get enough frames |
   | Add more RAM | The direct hardware fix |

   Points to note
   - The name comes from the sound of an old hard disk **thrashing** back and forth between distant tracks.
   - On a real computer the sign is unmistakable: the disk light stays on while the screen is frozen. Closing a few applications fixes it at once — which is simply "reducing the degree of multiprogramming" done by hand.

14. **(a) What do you mean by virtual memory?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*

   Answer: `Virtual memory` is a memory-management technique in which **part of the hard disk is used as if it were extra RAM**, so that a program can run even when it is larger than the physical memory installed in the machine.

   The core idea
   - Every process is given its own large, continuous-looking **virtual address space**. It never sees real physical addresses.
   - The `MMU` (Memory Management Unit), built into the CPU, translates each **virtual address** into a **physical address** using the process's **page table**.
   - Only the pages actually being used are kept in RAM — this is **demand paging**. Everything else waits on disk in the `swap` area.
   ```
      Program's view (virtual)          Reality (physical)
      +-----------------+               +-----------------+
      | page 0          |-------------->| frame 3         |
      | page 1          |   on disk     +-----------------+
      | page 2          |-------------->| frame 0         |
      | page 3          |   on disk     +-----------------+
      | page 4          |-------------->| frame 7         |
      +-----------------+               +-----------------+

      The program believes it has all 5 pages in memory.
      In fact only 3 are - the OS fetches the others when
      they are touched (a PAGE FAULT).
   ```

   Why it is used

   | Benefit | Explanation |
   |---|---|
   | Run programs **larger than RAM** | Only the active portion needs to be resident |
   | Run **more programs at once** | Each needs only its working set in memory |
   | **Isolation** | Each process has its own address space; it cannot name another's memory |
   | **Simpler programming** | Memory looks like one continuous block |
   | **No external fragmentation** | Memory is allocated in fixed-size pages |

   The cost

   | Problem | Why |
   |---|---|
   | Slower when paging | Disk is thousands of times slower than RAM |
   | **Thrashing** | If too much paging is needed, the system swaps more than it computes |
   | More complex OS | Page tables, replacement algorithms, fault handling |

   Points to note
   - On Windows the disk area is the **pagefile**; on Linux it is the **swap partition** or swap file.
   - **Virtual memory is not the same as "more RAM".** It is an *illusion* of more memory. Everything in it still has to pass through real RAM to be used — the disk just holds what is not needed at this moment.

15. **A system uses 8 page frames to store process pages in main memory. It uses the minimum page replacement policy. Assume that all page frames are initially blank. 64 separate pages were inserted and then the pages were inserted in reverse order. How many pages will be miss?** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*

   Answer: **120 page misses** — 64 in the forward pass and 56 in the reverse pass.

   *(The question's phrase "minimum page replacement policy" is almost certainly `LRU` — the policy that minimises faults among implementable algorithms. The LRU working is given below, and the Optimal reading is noted at the end.)*

   Given
   ```
      Frames        : 8   (initially blank)
      First pass    : pages 1, 2, 3, ..., 64   (forward)
      Second pass   : pages 64, 63, 62, ..., 1 (reverse)
      Policy        : LRU
   ```

   **Pass 1 — forward, pages 1 to 64**
   ```
      Every page is referenced for the FIRST time, and no page
      repeats within the pass.

      -> all 64 references are faults

      After the pass, the 8 frames hold the last 8 pages:

         frames : 57, 58, 59, 60, 61, 62, 63, 64
         LRU order (oldest -> newest) : 57, 58, ..., 64

      Faults so far = 64
   ```

   **Pass 2 — reverse, pages 64 down to 1**
   ```
      Ref 64 -> resident           HIT
      Ref 63 -> resident           HIT
      Ref 62 -> resident           HIT
      ...
      Ref 57 -> resident           HIT      (8 hits in total)

      Ref 56 -> NOT resident       FAULT
                evict LRU = 64 (referenced first in this pass,
                so it is now the oldest of the eight)

      Ref 55 -> FAULT, evict 63
      Ref 54 -> FAULT, evict 62
      ...
      Ref  1 -> FAULT

      Faults in pass 2 = 56   (pages 56 down to 1)
      Hits   in pass 2 =  8   (pages 64 down to 57)
   ```

   **Total**
   ```
      Pass 1 :  64 faults
      Pass 2 :  56 faults
      --------------------
      TOTAL  : 120 page misses
   ```

   The general formula
   ```
      With n distinct pages, f frames, one forward pass
      followed by one reverse pass under LRU:

         total misses  =  n  +  (n - f)

      Here :   64 + (64 - 8)  =  64 + 56  =  120
   ```

   Why the reverse pass is so bad
   - LRU evicts the page used **longest ago**. In a reverse scan the page used longest ago is exactly the page you are about to need next. LRU therefore throws out precisely the wrong page every single time.
   - This is the classic worst case for LRU, and it is why a sequential scan through data much larger than memory performs so poorly.

   Points to note
   - Reading "minimum" as **Optimal** instead would give far fewer faults, because Optimal looks ahead and would keep pages 1–8 resident during the forward pass. In an exam, state the assumption you made — the LRU reading with the clean `n + (n − f)` formula is the expected answer.
   - The lesson: when the set of pages being cycled through is much larger than the number of frames, **almost every reference faults**, and the system is on the edge of thrashing.

16. **(খ) Virtual Memory বলতে কী বোঝায়? এর কার্যপদ্ধতি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1093 (ET: N/A)]*

   Answer: **Virtual Memory** হলো এমন একটি কৌশল, যেখানে **হার্ড ডিস্কের একটি অংশকে বাড়তি RAM হিসেবে ব্যবহার করা হয়** — ফলে RAM-এর চেয়ে বড় প্রোগ্রামও চালানো যায়, এবং একসাথে অনেক বেশি প্রোগ্রাম চলতে পারে।

   মূল ধারণা
   - প্রতিটি প্রসেস নিজের জন্য একটি বড়, অবিচ্ছিন্ন দেখতে **virtual address space** পায়। সে কখনো আসল ভৌত ঠিকানা দেখে না।
   - CPU-র ভেতরের `MMU` (Memory Management Unit) প্রতিটি virtual address-কে **page table** ব্যবহার করে physical address-এ রূপান্তর করে।

   **কার্যপদ্ধতি — Demand Paging**
   ```
      প্রোগ্রামের মেমরি  ->  নির্দিষ্ট মাপের PAGE-এ ভাগ করা হয়
      ভৌত RAM          ->  একই মাপের FRAME-এ ভাগ করা হয়

      প্রোগ্রামের দৃষ্টিতে              বাস্তবে
      +-----------------+            +-----------------+
      | page 0          |----------->| frame 3         |
      | page 1          |  ডিস্কে      +-----------------+
      | page 2          |----------->| frame 0         |
      | page 3          |  ডিস্কে      +-----------------+
      | page 4          |----------->| frame 7         |
      +-----------------+            +-----------------+

      প্রোগ্রাম ভাবছে পাঁচটি পেজই মেমরিতে আছে।
      আসলে আছে তিনটি - বাকিগুলো দরকার হলে OS ডিস্ক থেকে আনে।
   ```

   ধাপে ধাপে কী ঘটে
   ```
      ১. প্রোগ্রাম একটি virtual address স্পর্শ করল
      ২. MMU page table দেখল
      ৩. পেজটি RAM-এ আছে ?
            হ্যাঁ -> সরাসরি পড়া হলো
            না   -> PAGE FAULT
      ৪. OS দায়িত্ব নিল, ডিস্কে পেজটি খুঁজল
      ৫. একটি খালি ফ্রেম নিল; খালি না থাকলে
         page replacement algorithm দিয়ে একটি পেজ সরাল
      ৬. ডিস্ক থেকে পেজটি ফ্রেমে আনল (সবচেয়ে ধীর ধাপ)
      ৭. Page table হালনাগাদ করল, present bit = 1
      ৮. থেমে যাওয়া নির্দেশটি আবার চালানো হলো - এবার সফল
   ```

   সুবিধা ও অসুবিধা

   | সুবিধা | অসুবিধা |
   |---|---|
   | RAM-এর চেয়ে বড় প্রোগ্রাম চলে | ডিস্ক RAM-এর চেয়ে হাজার গুণ ধীর |
   | একসাথে বেশি প্রোগ্রাম চলে | বেশি পেজিং হলে **thrashing** হয় |
   | প্রতিটি প্রসেস পরস্পর থেকে সুরক্ষিত | OS জটিল হয়ে যায় |
   | External fragmentation থাকে না | স্থানান্তরের সময় বিদ্যুৎ গেলে ঝুঁকি |

   Points to note
   - উইন্ডোজে এই ডিস্ক-এলাকার নাম **pagefile**, লিনাক্সে **swap partition**।
   - **Virtual memory মানে "বেশি RAM" নয়** — এটি বেশি মেমরি থাকার একটি **বিভ্রম**। ব্যবহার করতে হলে তথ্যকে শেষ পর্যন্ত আসল RAM-এ আসতেই হয়; ডিস্ক কেবল এই মুহূর্তে অপ্রয়োজনীয় অংশটুকু ধরে রাখে।

   ভার্চুয়াল মেমরি কীভাবে কাজ করে
   ![A large virtual address space mapped onto limited physical memory, with inactive pages kept on secondary storage](images/virtual-memory.webp)

   *প্রোগ্রামের পুরোটা RAM-এ রাখার দরকার নেই — যে পৃষ্ঠাগুলো এখন লাগছে কেবল সেগুলোই থাকে, বাকিগুলো ডিস্কে। দরকার পড়লে **page fault** হয়, OS সেই পৃষ্ঠা এনে page table হালনাগাদ করে এবং নির্দেশটি আবার চালায়। ফলে RAM-এর চেয়ে বড় প্রোগ্রামও চালানো যায়। (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*

## Process Management & Process States (12)

1. **(b) What is process? Describe different states of a process.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*

   Answer: A `process` is a **program in execution** — a program is a passive file sitting on disk, and a process is that program actually running, with its own memory, registers and program counter.

   ![Process state diagram showing a process moving from new to ready, ready to running when the scheduler dispatches it, running back to ready on interrupt, running to waiting when it needs I/O, waiting back to ready when the I/O completes, and running to terminated when it finishes](images/process-states-gfg.webp)

   *Follow the arrows: a process may loop between ready, running and waiting hundreds of times, but it enters **new** only once and leaves through **terminated** only once. (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*

   **The states of a process**

   | State | What it means |
   |---|---|
   | **New** | The process is being created. Its program is still in secondary storage and the OS is preparing its `PCB` |
   | **Ready** | It is in main memory and waiting in the **ready queue** for its turn on the CPU. It has everything it needs except the CPU |
   | **Running** | The CPU is executing its instructions. On a single-core machine only **one** process can be here at a time |
   | **Waiting / Blocked** | It cannot continue until some event happens — an I/O completion, user input, or a locked resource becoming free |
   | **Terminated** | It has finished or been killed. The OS deletes its PCB and frees its resources |
   | **Suspended Ready** | A ready process has been swapped out to disk because memory was short. It returns to **Ready** when brought back |
   | **Suspended Wait** | A blocked process has been swapped out to disk. It returns to **Waiting** when brought back |

   **The transitions and what causes each**

   | Transition | Cause |
   |---|---|
   | New → Ready | Resources allocated and the process is loaded into main memory |
   | Ready → Running | The **scheduler** picks it and gives it the CPU (`dispatch`) |
   | Running → Ready | **Preemption** — its time slice ended, or a higher-priority process arrived |
   | Running → Waiting | It requested I/O or a resource that is not yet available |
   | Waiting → Ready | The awaited event completed |
   | Running → Terminated | It finished normally, or was killed |
   | Waiting → Terminated | It was aborted while waiting |

   Points to note
   - **New** and **Terminated** happen exactly **once** each. Ready, Running and Waiting can repeat any number of times.
   - **Ready and Waiting are not the same.** A ready process needs only the CPU; a waiting process needs something else entirely, and giving it the CPU would be useless.
   - Swapping between main memory and disk is handled by the **medium-term scheduler**, and that is what creates the two suspended states.

2. **(c) Define context switch with proper example.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*

   Answer: A `context switch` is the act of **saving the complete state of one process and restoring the saved state of another**, so that the CPU can move from running one to running the other.

   What "context" means — everything that must be saved
   ```
      - Program Counter (PC)    : which instruction comes next
      - CPU registers           : every register's current value
      - Stack Pointer           : where the stack currently is
      - Process state           : Running / Ready / Blocked
      - Memory management info  : page table, base and limit registers
      - Open files and I/O status
      - Accounting information

      All of this is written into the process's PCB
      (Process Control Block).
   ```

   The steps
   ```
      1. Something triggers the switch - timer, interrupt,
         I/O request or a higher-priority process arriving
      2. The CPU switches to kernel mode
      3. Process P1's full context is SAVED into P1's PCB
      4. P1 is moved to the Ready or Blocked queue
      5. The scheduler selects the next process, P2
      6. P2's context is RESTORED from P2's PCB
      7. The CPU resumes P2 exactly where it had stopped
   ```

   **A proper example**
   ```
      You are typing in a word processor while music plays.

      t = 0 ms   Word processor is RUNNING.
                 It is at instruction 4521, registers hold
                 the half-typed word "operat".

      t = 10 ms  The timer interrupt fires - quantum over.

                 SAVE : PC = 4522, registers, stack pointer,
                        page table -> written into Word's PCB
                 Word moves to the READY queue.

                 LOAD : the music player's PCB is read back.
                        PC = 8830, its registers restored.
                 The music player starts RUNNING from exactly
                 where it had left off - mid-way through
                 decoding an audio frame.

      t = 20 ms  The timer fires again, and the reverse happens.

      To you, both appear to run at once. In reality the CPU
      is switching about 100 times a second.
   ```

   When a context switch happens

   | Trigger | Explanation |
   |---|---|
   | Time slice expires | In multitasking, each process gets a fixed `quantum` |
   | I/O request | The process blocks, so the CPU would otherwise sit idle |
   | Interrupt | Hardware needs attention |
   | Higher-priority process arrives | Under preemptive scheduling |
   | System call | The process asks the kernel for a service |

   Points to note
   - A context switch is **pure overhead** — during it the CPU does no useful user work, only bookkeeping. A very small time quantum gives smooth response but wastes time switching; a large one is efficient but feels sluggish.
   - **Switching between threads of the same process is much cheaper** than switching between processes, because the threads share one address space, so the page table and memory mappings do not have to change.

3. **(খ) Process কী? বিভিন্ন ধরনের Process state এর কাজ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*

   Answer: `Process` হলো **চলমান অবস্থায় থাকা একটি প্রোগ্রাম** — প্রোগ্রাম ডিস্কে পড়ে থাকা নিষ্ক্রিয় একটি ফাইল, আর প্রসেস হলো সেই প্রোগ্রামটিই যখন নিজের মেমরি, রেজিস্টার ও প্রোগ্রাম কাউন্টার নিয়ে সত্যিই চলছে।

   ![Process state diagram showing a process moving from new to ready, ready to running when the scheduler dispatches it, running back to ready on interrupt, running to waiting when it needs I/O, waiting back to ready when the I/O completes, and running to terminated when it finishes](images/process-states-gfg.webp)

   *তীরগুলো অনুসরণ করুন — একটি প্রসেস ready, running ও waiting-এর মধ্যে বহুবার ঘোরাফেরা করতে পারে, কিন্তু **new**-তে ঢোকে একবার আর **terminated** দিয়ে বেরোয় একবার। (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*

   **প্রতিটি Process State-এর কাজ**

   | অবস্থা | কাজ / অর্থ |
   |---|---|
   | **New** | প্রসেসটি তৈরি হচ্ছে। প্রোগ্রাম এখনো সেকেন্ডারি স্টোরেজে, আর OS তার `PCB` প্রস্তুত করছে |
   | **Ready** | মূল মেমরিতে আছে এবং **ready queue**-তে CPU-র অপেক্ষায়। CPU ছাড়া তার আর কিছুই লাগে না |
   | **Running** | CPU এখন তার নির্দেশ চালাচ্ছে। এক কোরে একবারে **একটিমাত্র** প্রসেস এই অবস্থায় থাকতে পারে |
   | **Waiting / Blocked** | কোনো ঘটনার অপেক্ষায় আটকে আছে — I/O শেষ হওয়া, ব্যবহারকারীর ইনপুট, বা কোনো সম্পদ মুক্ত হওয়া |
   | **Terminated** | কাজ শেষ বা বন্ধ করে দেওয়া হয়েছে। OS তার PCB মুছে সম্পদ ফেরত নেয় |
   | **Suspended Ready** | মেমরির অভাবে একটি ready প্রসেসকে ডিস্কে সরিয়ে রাখা হয়েছে। ফিরিয়ে আনলে আবার Ready হয় |
   | **Suspended Wait** | একটি blocked প্রসেসকে ডিস্কে সরানো হয়েছে। ফিরিয়ে আনলে আবার Waiting হয় |

   **অবস্থা পরিবর্তনের কারণ**

   | পরিবর্তন | কারণ |
   |---|---|
   | New → Ready | সম্পদ বরাদ্দ হলো, প্রসেস মেমরিতে এলো |
   | Ready → Running | **শিডিউলার** তাকে বেছে CPU দিল (`dispatch`) |
   | Running → Ready | **Preemption** — সময়খণ্ড শেষ, বা উচ্চতর অগ্রাধিকারের প্রসেস এলো |
   | Running → Waiting | I/O বা কোনো সম্পদ চাইল যা এখনো পাওয়া যাচ্ছে না |
   | Waiting → Ready | যে ঘটনার অপেক্ষা ছিল তা সম্পন্ন হলো |
   | Running → Terminated | স্বাভাবিকভাবে শেষ হলো, বা মেরে ফেলা হলো |

   Points to note
   - **New ও Terminated ঠিক একবার করে** ঘটে। Ready, Running ও Waiting যতবার খুশি ঘুরতে পারে।
   - **Ready আর Waiting এক নয়** — ready প্রসেসের শুধু CPU দরকার; waiting প্রসেসের অন্য কিছু দরকার, তাকে CPU দিলেও কোনো লাভ নেই। পরীক্ষায় এটিই সবচেয়ে বেশি জিজ্ঞাসিত পার্থক্য।
   - মেমরি ও ডিস্কের মধ্যে অদলবদল করে **medium-term scheduler**, আর সেখান থেকেই suspended অবস্থা দুটি আসে।

4. **Explain the process state.** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*

   Answer: A process moves through a fixed set of **states** during its life. The operating system records the current state in the process's `PCB` and moves it from one queue to another as the state changes.

   ![Process state diagram showing a process moving from new to ready, ready to running when the scheduler dispatches it, running back to ready on interrupt, running to waiting when it needs I/O, waiting back to ready when the I/O completes, and running to terminated when it finishes](images/process-states-gfg.webp)

   *The loop in the middle — ready → running → waiting → ready — is where a process spends nearly all its life. New and terminated are visited once each. (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*

   **The five main states**

   | State | Meaning | Where the process is |
   |---|---|---|
   | **New** | Being created; its PCB is being set up | Secondary storage |
   | **Ready** | Has everything except the CPU | Main memory, in the **ready queue** |
   | **Running** | Instructions are being executed right now | On the CPU |
   | **Waiting / Blocked** | Waiting for an event such as I/O | Main memory, in a **device queue** |
   | **Terminated** | Finished or killed; PCB deleted | Removed |

   **Two extra states used when memory runs short**

   | State | Meaning |
   |---|---|
   | **Suspended Ready** | A ready process swapped out to disk; returns to Ready when swapped back in |
   | **Suspended Wait** | A blocked process swapped out to disk; returns to Waiting when swapped back in |

   **Transitions in detail**
   ```
      New -> Ready      : admitted; memory allocated, PCB ready
      Ready -> Running  : DISPATCH - the scheduler picks it
      Running -> Ready  : PREEMPTION - quantum expired, or a
                          higher-priority process arrived
      Running -> Waiting: the process requested I/O or a
                          resource that is not available
      Waiting -> Ready  : the awaited event has completed
      Running -> Terminated : finished, or killed
      Waiting -> Terminated : aborted while waiting
   ```

   A life story, concretely
   ```
      You double-click a text editor.

      NEW       : the OS reads the file, builds a PCB
      READY     : it joins the queue, waiting for a CPU slot
      RUNNING   : the CPU executes it, the window appears
      WAITING   : you have not typed anything yet - it waits
                  for keyboard input
      READY     : you press a key; the event completed
      RUNNING   : it processes your keystroke
      ... this loop repeats for hours ...
      TERMINATED: you close the window
   ```

   Points to note
   - The single most important distinction: **Ready means "give me the CPU and I will run"; Waiting means "the CPU is useless to me right now".** Giving the CPU to a waiting process would waste it entirely.
   - Only one process per CPU core can be in **Running** at any instant. Everything else is ready, waiting or suspended.

5. **(ক) Process কী? একটি Process এর বিভিন্ন ধাপগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*

   Answer: `Process` হলো **চলমান অবস্থায় থাকা একটি প্রোগ্রাম**। ডিস্কে পড়ে থাকা প্রোগ্রাম নিষ্ক্রিয়; সেটি মেমরিতে এসে চলতে শুরু করলেই তাকে প্রসেস বলা হয়।

   প্রোগ্রাম বনাম প্রসেস

   | বিষয় | Program | Process |
   |---|---|---|
   | প্রকৃতি | নিষ্ক্রিয় (passive) | সক্রিয় (active) |
   | অবস্থান | ডিস্কে একটি ফাইল | মূল মেমরিতে |
   | জীবনকাল | স্থায়ী | অস্থায়ী — শেষ হলে মুছে যায় |
   | সংখ্যা | একটি প্রোগ্রাম থেকে **অনেকগুলো** প্রসেস চলতে পারে | প্রতিটি আলাদা |
   | উদাহরণ | `chrome.exe` ফাইলটি | Chrome-এর খোলা প্রতিটি ট্যাব |

   **একটি Process-এর বিভিন্ন ধাপ (States)**

   ![Process state diagram showing a process moving from new to ready, ready to running when the scheduler dispatches it, running back to ready on interrupt, running to waiting when it needs I/O, waiting back to ready when the I/O completes, and running to terminated when it finishes](images/process-states-gfg.webp)

   *মাঝের চক্রটি — ready → running → waiting → ready — এখানেই প্রসেস তার প্রায় পুরো জীবন কাটায়। (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*

   | # | ধাপ | অর্থ |
   |---|---|---|
   | ১ | **New** | প্রসেসটি তৈরি হচ্ছে; OS তার `PCB` বানাচ্ছে |
   | ২ | **Ready** | মেমরিতে এসে গেছে, শুধু CPU-র অপেক্ষায় ready queue-তে আছে |
   | ৩ | **Running** | CPU এখন এর নির্দেশ চালাচ্ছে |
   | ৪ | **Waiting / Blocked** | কোনো ঘটনার (I/O, ইনপুট) অপেক্ষায় আটকে আছে |
   | ৫ | **Terminated** | কাজ শেষ; PCB মুছে সম্পদ ফেরত নেওয়া হয়েছে |

   অতিরিক্ত দুটি ধাপ (মেমরি কম পড়লে)
   - **Suspended Ready** — ready প্রসেসকে ডিস্কে সরিয়ে রাখা হয়েছে।
   - **Suspended Wait** — blocked প্রসেসকে ডিস্কে সরিয়ে রাখা হয়েছে।

   ধাপে ধাপে উদাহরণ
   ```
      টেক্সট এডিটরে ডাবল-ক্লিক করলেন

      New        : OS ফাইল পড়ে PCB তৈরি করল
      Ready      : কিউতে দাঁড়িয়ে CPU-র অপেক্ষা
      Running    : CPU চালাল, জানালা খুলল
      Waiting    : আপনি এখনো কিছু টাইপ করেননি - কীবোর্ডের অপেক্ষা
      Ready      : আপনি একটি কী চাপলেন - ঘটনা সম্পন্ন
      Running    : কীস্ট্রোক প্রক্রিয়া করল
      ... এই চক্র ঘণ্টার পর ঘণ্টা চলে ...
      Terminated : জানালা বন্ধ করলেন
   ```

   Points to note
   - **New ও Terminated একবার করেই** ঘটে; বাকি তিনটি অবস্থা যতবার খুশি ঘুরতে পারে।
   - **Ready মানে "CPU দিন, আমি চলব"; Waiting মানে "এখন CPU দিলেও আমার কোনো কাজে লাগবে না"** — এই পার্থক্যটিই পরীক্ষায় সবচেয়ে বেশি আসে।

6. **অথবা, (ক) Process Control Block (PCB) কী? এটি একটি Process সংক্রান্ত যে যে তথ্য রাখে সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

   Answer: `Process Control Block` (PCB) হলো প্রতিটি প্রসেসের জন্য অপারেটিং সিস্টেমের রাখা একটি **তথ্যভাণ্ডার (data structure)**, যেখানে সেই প্রসেস সম্পর্কে সব জরুরি তথ্য থাকে। একে প্রসেসের **"পরিচয়পত্র ও ব্যক্তিগত ফাইল"** বলা যায়।

   কেন দরকার
   - CPU যখন এক প্রসেস থেকে অন্যটিতে যায় (`context switch`), তখন আগের প্রসেসটি ঠিক কোথায় ছিল তা মনে রাখতে হয়। সেই সব তথ্য PCB-তেই জমা থাকে, তাই প্রসেসটি পরে **ঠিক সেখান থেকেই** আবার শুরু করতে পারে।

   **PCB যে যে তথ্য রাখে**

   | # | তথ্য | বিবরণ |
   |---|---|---|
   | ১ | **Process ID (PID)** | প্রসেসের অনন্য শনাক্তকারী নম্বর |
   | ২ | **Process State** | বর্তমান অবস্থা — New / Ready / Running / Waiting / Terminated |
   | ৩ | **Program Counter (PC)** | পরবর্তী কোন নির্দেশটি চালাতে হবে তার ঠিকানা |
   | ৪ | **CPU Registers** | সব রেজিস্টার ও স্ট্যাক পয়েন্টারের সংরক্ষিত মান |
   | ৫ | **Scheduling Information** | অগ্রাধিকার (priority), কোন কিউতে আছে, রিয়েল-টাইম হলে deadline |
   | ৬ | **Memory Management Information** | পেজ টেবিল, বেস ও লিমিট রেজিস্টার, সেগমেন্ট টেবিল |
   | ৭ | **Resource Allocation** | কোন কোন মেমরি, ফাইল ও I/O ডিভাইস এই প্রসেসকে দেওয়া হয়েছে |
   | ৮ | **Interrupt Details** | প্রসেসটি কী কী interrupt তৈরি করেছে এবং OS কীভাবে সামলেছে |
   | ৯ | **IPC Data** | শেয়ার্ড মেমরি, পাইপ বা মেসেজ কিউ-র ফ্ল্যাগ ও পয়েন্টার |
   | ১০ | **Synchronization Data** | lock সংক্রান্ত তথ্য — deadlock ও race condition সামলানোর জন্য |
   | ১১ | **Security Data** | ব্যবহারকারী আইডি, গ্রুপ আইডি, অনুমতি |
   | ১২ | **Parent PID** | কোন প্রসেস একে তৈরি করেছে |

   PCB দেখতে যেমন
   ```
      +---------------------------------------+
      |  Process ID            : 2451         |
      +---------------------------------------+
      |  Process State         : Running      |
      +---------------------------------------+
      |  Program Counter       : 0x0040A12C   |
      +---------------------------------------+
      |  CPU Registers         : AX, BX, SP…  |
      +---------------------------------------+
      |  Priority / Scheduling : 7            |
      +---------------------------------------+
      |  Memory : page table pointer, limits  |
      +---------------------------------------+
      |  Open files, I/O devices              |
      +---------------------------------------+
      |  Security : UID, GID, permissions     |
      +---------------------------------------+
      |  Parent PID            : 2104         |
      +---------------------------------------+
   ```

   Process Table
   - সব প্রসেসের PCB-গুলো একসাথে রাখা হয় **Process Table**-এ। এটি মূলত একটি তালিকা, যেখানে প্রতিটি `PID`-র বিপরীতে তার PCB-র ঠিকানা থাকে।

   Points to note
   - **PCB তৈরি হয় New অবস্থায়, আর মুছে যায় Terminated অবস্থায়** — অর্থাৎ PCB-র আয়ু আর প্রসেসের আয়ু এক।
   - প্রতিটি **থ্রেডের** আলাদা PCB থাকে না; থ্রেডের থাকে ছোট একটি `TCB` (Thread Control Block), কারণ একই প্রসেসের থ্রেডগুলো PCB ও মেমরি স্পেস ভাগাভাগি করে। এ কারণেই থ্রেডের context switch অনেক দ্রুত।

7. **Write down the name of four information stored in PCB (Process Control Block).** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*

   Answer: Four pieces of information stored in a `PCB` (Process Control Block):

   | # | Information | What it holds |
   |---|---|---|
   | 1 | **Process ID (PID)** | The unique number identifying this process |
   | 2 | **Process state** | New, Ready, Running, Waiting or Terminated |
   | 3 | **Program Counter (PC)** | The address of the next instruction to execute |
   | 4 | **CPU registers** | The saved values of all registers and the stack pointer |

   Why these four in particular
   ```
      When the CPU is taken away from a process, the OS must
      be able to put it back EXACTLY where it was.

      PID            -> which process is this?
      State          -> what was it doing?
      Program Counter-> which instruction comes next?
      Registers      -> what were its working values?

      Without these four, the process could never be resumed.
   ```

   The full list, for completeness
   - **Scheduling information** — priority, which queue it is in, deadlines for real-time processes.
   - **Memory management information** — page table pointer, base and limit registers, segment table.
   - **Resource allocation** — open files, allocated I/O devices, memory blocks.
   - **IPC data** — shared memory, pipes and message queue pointers.
   - **Synchronization data** — lock information, used to handle deadlock and race conditions.
   - **Security data** — user ID, group ID, permissions.
   - **Parent PID** — which process created this one.
   - **Interrupt details** — interrupts the process raised and how the OS handled them.

   Points to note
   - All the PCBs together form the **Process Table**, which maps each `PID` to its PCB.
   - The PCB is created in the **New** state and deleted in the **Terminated** state — its life is exactly the process's life.
   - Threads do **not** each get a full PCB. A thread gets a small `TCB` (Thread Control Block), because all threads in a process share one PCB and one address space. That is why switching threads is much faster than switching processes.

8. **Operating System এর Process state diagram অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*

   Answer:

   **Process State Diagram**
   ```
                     +-----------+
                     |    NEW    |
                     +-----------+
                           |
                           |  admitted
                           v
         +-----------------------------------+
         |              READY                |<---------+
         +-----------------------------------+          |
                   |                    ^               |
      scheduler    |                    |  interrupt /  |
      dispatch     |                    |  quantum over |
                   v                    |               |
         +-----------------------------------+          |
         |             RUNNING               |          |
         +-----------------------------------+          |
            |                        |                  |
            | exit                   | I/O or event      | I/O or event
            |                        | wait              | completed
            v                        v                  |
      +-------------+         +-----------------+        |
      | TERMINATED  |         | WAITING/BLOCKED |--------+
      +-------------+         +-----------------+
   ```

   **প্রতিটি অবস্থার অর্থ**

   | অবস্থা | অর্থ |
   |---|---|
   | **New** | প্রসেসটি তৈরি হচ্ছে; OS তার PCB বানাচ্ছে |
   | **Ready** | মেমরিতে আছে, শুধু CPU-র অপেক্ষায় |
   | **Running** | CPU এখন এর নির্দেশ চালাচ্ছে |
   | **Waiting / Blocked** | কোনো ঘটনার (I/O) অপেক্ষায় আটকে আছে |
   | **Terminated** | কাজ শেষ, PCB মুছে ফেলা হয়েছে |

   **তীরগুলোর কারণ**

   | পরিবর্তন | কারণ |
   |---|---|
   | New → Ready | admitted — সম্পদ বরাদ্দ হলো, প্রসেস মেমরিতে এলো |
   | Ready → Running | dispatch — শিডিউলার তাকে CPU দিল |
   | Running → Ready | interrupt / সময়খণ্ড শেষ / উচ্চতর অগ্রাধিকারের প্রসেস এলো |
   | Running → Waiting | I/O বা কোনো ঘটনার জন্য অপেক্ষা করতে হচ্ছে |
   | Waiting → Ready | অপেক্ষিত ঘটনা সম্পন্ন হলো |
   | Running → Terminated | exit — কাজ শেষ |

   Points to note
   - ছবিতে অবশ্যই **পাঁচটি অবস্থা ও ছয়টি তীর** থাকতে হবে, এবং প্রতিটি তীরের পাশে **কারণ** লেখা থাকতে হবে — শুধু বাক্স আঁকলে নম্বর কাটা যায়।
   - **Waiting → Running** বলে কোনো তীর **নেই**। blocked প্রসেস আগে Ready-তে ফিরবে, তারপর শিডিউলার তাকে বেছে নিলে Running হবে। এটিই সবচেয়ে সাধারণ ভুল।
   - মেমরি কম পড়লে আরও দুটি অবস্থা যোগ হয় — **Suspended Ready** ও **Suspended Wait**, যেখানে প্রসেসকে ডিস্কে সরিয়ে রাখা হয়।

9. **(i) Operating System এর Process State Transition Diagram আঁকুন ও ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*

   Answer:

   ![Process state diagram showing a process moving from new to ready, ready to running when the scheduler dispatches it, running back to ready on interrupt, running to waiting when it needs I/O, waiting back to ready when the I/O completes, and running to terminated when it finishes](images/process-states-gfg.webp)

   *মাঝের চক্রটি — ready → running → waiting → ready — এখানেই প্রসেস তার প্রায় পুরো জীবন কাটায়। new ও terminated অবস্থায় সে একবার করেই যায়। (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*

   একই ছবি লেখার আকারে
   ```
                     +-----------+
                     |    NEW    |
                     +-----------+
                           | admitted
                           v
         +-----------------------------------+
         |              READY                |<---------+
         +-----------------------------------+          |
                   | dispatch           ^               |
                   v                    | interrupt     | I/O
         +-----------------------------------+          | completed
         |             RUNNING               |          |
         +-----------------------------------+          |
            | exit                   | I/O wait         |
            v                        v                  |
      +-------------+         +-----------------+       |
      | TERMINATED  |         | WAITING/BLOCKED |-------+
      +-------------+         +-----------------+
   ```

   **ব্যাখ্যা — প্রতিটি অবস্থা**

   | অবস্থা | কী ঘটছে |
   |---|---|
   | **New** | প্রসেসটি তৈরি হচ্ছে। প্রোগ্রাম এখনো সেকেন্ডারি স্টোরেজে, OS তার `PCB` প্রস্তুত করছে |
   | **Ready** | মূল মেমরিতে এসে **ready queue**-তে দাঁড়িয়েছে। CPU ছাড়া আর কিছুই লাগে না |
   | **Running** | CPU এখন এর নির্দেশ চালাচ্ছে। এক কোরে একবারে একটিমাত্র প্রসেস |
   | **Waiting / Blocked** | I/O, ইনপুট বা কোনো সম্পদের অপেক্ষায় আটকে আছে |
   | **Terminated** | কাজ শেষ বা বন্ধ; PCB মুছে সম্পদ ফেরত নেওয়া হয়েছে |

   **ব্যাখ্যা — প্রতিটি পরিবর্তন**

   | পরিবর্তন | কারণ |
   |---|---|
   | New → Ready | **admitted** — সম্পদ বরাদ্দ হলো, প্রসেস মেমরিতে এলো |
   | Ready → Running | **dispatch** — শিডিউলার একে বেছে CPU দিল |
   | Running → Ready | **preemption** — সময়খণ্ড শেষ, বা উচ্চতর অগ্রাধিকারের প্রসেস এলো |
   | Running → Waiting | I/O বা কোনো সম্পদ চাইল যা এখনো প্রস্তুত নয় |
   | Waiting → Ready | অপেক্ষিত ঘটনা সম্পন্ন হলো |
   | Running → Terminated | **exit** — স্বাভাবিকভাবে শেষ হলো বা মেরে ফেলা হলো |

   বাস্তব উদাহরণ
   ```
      টেক্সট এডিটর চালু করলেন  ->  New
      কিউতে দাঁড়াল            ->  Ready
      জানালা খুলল             ->  Running
      আপনি টাইপ করছেন না      ->  Waiting (কীবোর্ডের অপেক্ষা)
      একটি কী চাপলেন          ->  Ready
      কীস্ট্রোক প্রক্রিয়া করল   ->  Running
      জানালা বন্ধ করলেন       ->  Terminated
   ```

   Points to note
   - **Waiting → Running বলে কোনো তীর নেই।** blocked প্রসেস সব সময় আগে **Ready**-তে ফেরে, তারপর শিডিউলার বেছে নিলে Running হয়।
   - **New ও Terminated ঠিক একবার করে** ঘটে; বাকি তিনটি যতবার খুশি ঘুরতে পারে।
   - মেমরি কম পড়লে **Suspended Ready** ও **Suspended Wait** নামে আরও দুটি অবস্থা যোগ হয়, যা সামলায় **medium-term scheduler**।

10. **Operating System এর ক্ষেত্রে নিম্নোক্ত Process State গুলো ব্যবহার করে State Diagram অংকন করুন। [New, ready, Wait, Run, Terminated]** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040 (ET: DPI)]*

   Answer: প্রশ্নে দেওয়া চারটি অবস্থা — **New, Ready, Waiting, Terminated** — এবং এদের সংযোগকারী **Running** অবস্থা নিয়ে সম্পূর্ণ State Diagram নিচে দেওয়া হলো।

   **State Diagram**
   ```
                     +-----------+
                     |    NEW    |
                     +-----------+
                           |
                           |  admitted
                           v
         +-----------------------------------+
         |              READY                |<---------+
         +-----------------------------------+          |
                   |                    ^               |
       dispatch    |                    |  interrupt /  |  I/O
                   |                    |  quantum over |  completed
                   v                    |               |
         +-----------------------------------+          |
         |             RUNNING               |          |
         +-----------------------------------+          |
            |                        |                  |
            | exit                   | I/O wait         |
            v                        v                  |
      +-------------+         +-----------------+       |
      | TERMINATED  |         |     WAITING     |-------+
      +-------------+         +-----------------+
   ```

   **প্রতিটি অবস্থা**

   | অবস্থা | অর্থ |
   |---|---|
   | **New** | প্রসেসটি তৈরি হচ্ছে; OS তার `PCB` প্রস্তুত করছে |
   | **Ready** | মূল মেমরিতে আছে, **ready queue**-তে CPU-র অপেক্ষায় |
   | **Running** | CPU এখন এর নির্দেশ চালাচ্ছে |
   | **Waiting** | I/O বা কোনো ঘটনার অপেক্ষায় আটকে আছে |
   | **Terminated** | কাজ শেষ; PCB মুছে সম্পদ ফেরত নেওয়া হয়েছে |

   **প্রতিটি তীর ও তার কারণ**

   | # | পরিবর্তন | কারণ |
   |---|---|---|
   | ১ | New → Ready | **admitted** — সম্পদ বরাদ্দ, প্রসেস মেমরিতে এলো |
   | ২ | Ready → Running | **dispatch** — শিডিউলার তাকে CPU দিল |
   | ৩ | Running → Ready | **interrupt** — সময়খণ্ড শেষ বা উচ্চ অগ্রাধিকারের প্রসেস এলো |
   | ৪ | Running → Waiting | **I/O wait** — I/O বা কোনো সম্পদ চাইল |
   | ৫ | Waiting → Ready | **I/O completed** — অপেক্ষিত ঘটনা সম্পন্ন হলো |
   | ৬ | Running → Terminated | **exit** — কাজ শেষ বা মেরে ফেলা হলো |

   Points to note
   - **Waiting → Running বলে কোনো সরাসরি তীর নেই।** blocked প্রসেস আগে **Ready** হবে, তারপর শিডিউলার বেছে নিলে Running হবে — এটিই এই ছবির সবচেয়ে সাধারণ ভুল।
   - ছবিতে **পাঁচটি বাক্স ও ছয়টি লেবেলযুক্ত তীর** থাকলে পূর্ণ নম্বর পাওয়া যায়। শুধু বাক্স আঁকলে নয় — প্রতিটি তীরের পাশে কারণ লিখতে হবে।
   - **New ও Terminated একবার করেই** ঘটে; মাঝের তিনটি অবস্থা বহুবার ঘোরে।

11. **(c) What are the difference between process and threads?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*

   Answer: A `process` is a running program with its **own isolated memory**. A `thread` is a smaller unit of execution **inside** a process that **shares** that process's memory and resources.

   ![Diagram comparing a single-threaded process with a multi-threaded process, showing that the threads inside one process share the same code, data and open files while each thread keeps its own registers and its own stack](images/threads-process-gfg.png)

   *The important detail is what is shared and what is not. Code, data and open files are shared by every thread in the process; the registers and the stack are private to each thread. That single fact explains almost every difference below. (Diagram: GeeksforGeeks, "Difference Between Process and Thread".)*

   | Aspect | Process | Thread |
   |---|---|---|
   | Definition | An active program managed by the OS | An execution unit **within** a process |
   | Memory | Has its **own** address space | **Shares** its process's address space |
   | Creation cost | **Higher** — the OS must set up separate resources | **Lower** — it reuses the process's resources |
   | Context switching | **Slower** (page tables must change) | **Faster** (same address space) |
   | Weight | **Heavyweight** | **Lightweight** |
   | Independence | Isolated — one process crashing does not affect others | Dependent — a crash can bring down the whole process |
   | Communication | Needs `IPC` — pipes, message queues, shared memory. Slower | Direct, through shared memory. Much faster |
   | Data sharing | Not shared by default | Shared by default |
   | Control structure | Own `PCB`, own stack, own address space | Shares the PCB and address space; has its own `TCB` and **own stack** |
   | Identifier | Process ID (`PID`) | Thread ID (`TID`) |

   What threads share and what they keep private
   ```
      SHARED by all threads of one process:
         - code section
         - data section (global variables)
         - open files and other OS resources
         - heap memory

      PRIVATE to each thread:
         - program counter
         - CPU registers
         - its own STACK
         - thread ID
   ```

   The consequence of sharing — both sides
   - **Good:** threads communicate instantly through shared variables, with no system call needed. Creating one is cheap. Switching between them is fast.
   - **Bad:** because they share memory, two threads writing the same variable cause a `race condition`, which must be prevented with locks, mutexes or semaphores. And one thread crashing takes the whole process with it.

   A concrete example
   ```
      A web browser is ONE process with MANY threads:

         thread 1 : draws the page
         thread 2 : downloads images
         thread 3 : runs JavaScript
         thread 4 : listens for your clicks

      They share the same page data, so they must coordinate.
      If one crashes, the tab dies - but the other tabs,
      which are separate PROCESSES, survive.
   ```

   Points to note
   - The one-line summary: **a process is isolation, a thread is sharing.** Everything else follows from that.
   - Both have their own program counter, registers and stack. What a thread does **not** get is its own address space — and that is the whole difference.

12. **(b) What are the difference between process and thread?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*

   Answer: A `process` is a running program with its **own isolated memory**. A `thread` is a unit of execution **inside** a process that **shares** that process's memory.

   | Aspect | Process | Thread |
   |---|---|---|
   | Memory | Own address space | **Shares** the process's address space |
   | Weight | Heavyweight | **Lightweight** |
   | Creation cost | High | **Low** |
   | Context switching | Slow — page tables must be swapped | **Fast** — same address space |
   | Independence | Isolated; one crashing does not affect others | Dependent; one crashing kills the whole process |
   | Communication | Needs `IPC` (pipes, message queues, shared memory) — slow | Direct through shared memory — fast |
   | Data sharing | Not shared by default | Shared by default |
   | Control block | Own `PCB` | Shares the PCB; has its own `TCB` |
   | Identifier | `PID` | `TID` |

   Shared versus private
   ```
      SHARED by all threads of a process:
         code, global data, open files, heap

      PRIVATE to each thread:
         program counter, registers, its own STACK, thread ID
   ```

   Why the trade-off exists
   - **Threads are fast because they share.** No system call is needed for two threads to exchange data — they simply read the same variable.
   - **Threads are dangerous because they share.** Two threads writing the same variable at once causes a `race condition`, which must be prevented with a mutex, lock or semaphore. Processes never have this problem, because their memory is separate.

   A real example
   ```
      Chrome runs each TAB as a separate PROCESS,
      so one broken page cannot crash the whole browser.

      Inside one tab, it runs many THREADS - rendering,
      downloading, JavaScript - because they must share the
      page's data and need to be fast.
   ```

   Points to note
   - The one-line answer: **a process means isolation; a thread means sharing.** Every other difference follows from that.
   - A thread is sometimes called a **lightweight process (LWP)**, because it has its own execution context but none of the memory overhead.

## Concurrency, Threads & Synchronization (12)

1. **Multi-threaded processing and distributed computing have become essential.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

   Answer: Multi-threaded processing and distributed computing have become essential because **a single CPU core stopped getting faster**, while the amount of work we ask computers to do kept growing. The only way left to go faster is to do **many things at once**.

   **Why multi-threaded processing became essential**

   | Reason | Explanation |
   |---|---|
   | **Clock speeds stopped rising** | Processors stopped getting much faster around 2005 because of heat and power limits. Manufacturers added **more cores** instead. A single-threaded program uses only **one** of them, so it wastes most of a modern CPU |
   | **Responsiveness** | A program can keep its interface alive on one thread while doing slow work on another. Without this, every long operation would freeze the window |
   | **Resource sharing** | Threads of a process share the same memory, so they exchange data instantly with no `IPC` overhead |
   | **Economy** | Creating a thread is far cheaper than creating a process, and switching between threads is far faster |
   | **Scalability** | On a multi-core machine, threads can genuinely run in **parallel**, so the work really does finish sooner |

   ```
      One core at 3 GHz      ->  one thread, limited speed
      Eight cores at 3 GHz   ->  eight threads at once

      A single-threaded program on an 8-core machine
      uses 12.5% of the available power.
   ```

   **Why distributed computing became essential**

   | Reason | Explanation |
   |---|---|
   | **Scale beyond one machine** | No single computer can serve a billion users or store the whole internet. Work must be spread across thousands of machines |
   | **Fault tolerance** | If one machine fails, the others continue. A single server is a single point of failure |
   | **Geographic spread** | Users in Dhaka should be served from a nearby data centre, not one in California |
   | **Cost** | Many cheap commodity machines cost far less than one enormous supercomputer |
   | **Elasticity** | Cloud systems add machines during peak hours and release them afterwards |

   How the two fit together
   ```
      DISTRIBUTED COMPUTING : many MACHINES, connected by a network
                              communicate by MESSAGES

      MULTITHREADING        : many THREADS, inside one machine
                              communicate by SHARED MEMORY

      A real system uses both:
         a cluster of 100 servers (distributed),
         each running 16 threads (multithreaded).
   ```

   Real examples
   - **Google Search** — a query is split across thousands of machines, each of which uses many threads, and the partial results are merged in milliseconds.
   - **A web browser** — each tab is a separate process; inside a tab, threads handle rendering, downloading and JavaScript at the same time.
   - **Hadoop / MapReduce and Spark** — the standard frameworks for distributing a large computation over a cluster.

   Points to note
   - The price of both is **coordination**. Threads need locks and mutexes to avoid `race conditions`; distributed systems need consensus protocols and must cope with network failure and partial failure.
   - **Amdahl's Law** sets the limit: if 10% of a program must run sequentially, then even with infinite processors it can never be more than **10 times** faster. Parallelism helps only the part that can actually be parallelised.

2. **What is Multithreading programming? Why Multithreading used in programming?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 296 (ET: BIBM)]*

   Answer: `Multithreading programming` is writing a program so that it has **several threads of execution running inside one process**, each doing part of the work, while they all share the same memory and resources.

   What a thread is
   - A `thread` is **a single sequence stream within a process** — sometimes called a `lightweight process`.
   - All threads in a process **share** the code, the global data and the open files; each thread keeps its **own program counter, registers and stack**.

   **Why multithreading is used**

   | Reason | Explanation |
   |---|---|
   | **Improved performance** | On a multi-core CPU, threads run in genuine parallel, so the work finishes sooner |
   | **Increased responsiveness** | One thread can keep the interface alive while another does slow work. Without this, every long task would freeze the window |
   | **Concurrency** | Several activities can proceed at the same time within one application |
   | **Better CPU utilisation** | A single-threaded program on an 8-core machine uses only one core — 12.5% of the available power |
   | **Efficient resource sharing** | Threads share memory, so they exchange data instantly, with **no system call and no IPC overhead** |
   | **Economy** | Creating a thread is far cheaper than creating a process, and switching between threads is much faster |

   A concrete example
   ```
      A word processor as ONE process with FOUR threads:

         thread 1 : accepts your keystrokes          (must stay responsive)
         thread 2 : checks spelling in the background
         thread 3 : auto-saves every few minutes
         thread 4 : repaginates the document

      Single-threaded, the program would freeze every time
      it auto-saved or repaginated. With threads, you keep typing.
   ```

   **Types of thread**

   | | User-level threads (ULT) | Kernel-level threads (KLT) |
   |---|---|---|
   | Managed by | A **library in user space** | The **OS kernel** |
   | Kernel knows about them? | **No** | **Yes** |
   | Switching speed | **Fast** — no system call needed | Slower |
   | If one thread blocks | **The whole process blocks** | Only that thread blocks |
   | Multi-core use | Cannot use multiple cores properly | **True parallelism** across cores |
   | Implementation | Simple | More complex |

   The price of sharing
   - Because threads share memory, two threads writing the same variable at once cause a **race condition**. This must be prevented with a `mutex`, `lock` or `semaphore`.
   - Careless locking leads to **deadlock**. A thread crash can bring down the **entire process**, since there is no memory isolation between threads.

   Points to note
   - The simplest statement for an exam: **a process means isolation; a thread means sharing.** Every advantage and every danger of multithreading follows from that one fact.
   - Common examples — a web server giving each client request its own thread, a browser rendering while downloading, and a game drawing graphics on one thread while computing physics on another.

   Why multithreading
   ![A multithreaded process with several threads sharing one address space](images/threads-process-gfg.png)

   *Creating a process is expensive — a whole new address space. Creating a thread is cheap, and switching between threads of the same process needs no address-space change. That is why a web server uses one thread per request rather than one process. The price is that shared data needs **synchronisation**. (Diagram: GeeksforGeeks, "Thread in Operating System".)*

   ![Two processes using a semaphore to control entry to a critical section, with wait and signal operations guarding the shared resource](images/semaphore-example.webp)

   *A **semaphore** is the standard tool: `wait()` before the critical section, `signal()` after, so only the permitted number of threads are inside at once. (Diagram: GeeksforGeeks, "Semaphores in Process Synchronization".)*

3. **What is Multithreading System?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*

   Answer: A `multithreading system` is one in which a **single process contains several threads of execution**, all running inside the same memory space and sharing the process's resources, while each thread has its own program counter, registers and stack.

   What a thread is
   - A `thread` is **a single sequence stream within a process**, often called a `lightweight process`.

   What is shared and what is private
   ```
      SHARED by every thread of the process:
         - the code section
         - global data
         - open files and other OS resources
         - the heap

      PRIVATE to each thread:
         - program counter
         - CPU registers
         - its own STACK
         - thread ID
   ```

   Single-threaded versus multithreaded
   ```
      SINGLE-THREADED PROCESS        MULTITHREADED PROCESS

      +-------------------+          +-------------------------+
      | code | data | files|         | code | data | files      |
      +-------------------+          +-------------------------+
      | registers | stack |          | reg|reg|reg | st|st|st   |
      +-------------------+          +-------------------------+
      |     one thread    |          | thread1 thread2 thread3  |
      +-------------------+          +-------------------------+

      Code, data and files are shared.
      Registers and stacks are duplicated, one set per thread.
   ```

   Why such a system is used

   | Benefit | Explanation |
   |---|---|
   | **Responsiveness** | One thread keeps the interface alive while another does slow work |
   | **Resource sharing** | Threads share memory, so data exchange needs no `IPC` |
   | **Economy** | Creating and switching threads is far cheaper than for processes |
   | **Scalability** | On a multi-core CPU, threads run in true parallel |

   Two kinds of thread
   - **User-level threads** — managed by a library in user space. Fast to switch, but if one blocks, the **whole process** blocks, and they cannot properly use multiple cores.
   - **Kernel-level threads** — scheduled by the OS itself. Slower to switch, but one thread blocking does not stop the others, and they achieve **real parallelism**.

   Points to note
   - Examples of multithreaded systems everyone has used: a **web server** giving each client its own thread, a **browser** rendering while downloading, and a **word processor** spell-checking while you type.
   - The danger of sharing is the **race condition** — two threads writing the same variable at once. It must be prevented with a mutex, lock or semaphore, and careless locking then creates the risk of **deadlock**.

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
   - The order `0, 1, 2, 3` is the most likely output since children tend to be scheduled soon after creation, but the OS scheduler does not strictly guarantee this order — it is possible (though less common) to see them printed out of order.

5. **অথবা, (ক) Thread এর সংজ্ঞা দিন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*

   Answer: `Thread` হলো একটি প্রসেসের ভেতরের **একটিমাত্র সম্পাদন-ধারা (single sequence stream within a process)** — একে **lightweight process**-ও বলা হয়।

   মূল সংজ্ঞাটি ভেঙে বললে
   - একটি প্রসেসে এক বা একাধিক থ্রেড থাকতে পারে।
   - একই প্রসেসের সব থ্রেড **কোড, গ্লোবাল ডেটা, খোলা ফাইল ও হিপ মেমরি ভাগাভাগি করে**।
   - কিন্তু প্রতিটি থ্রেডের **নিজস্ব প্রোগ্রাম কাউন্টার, রেজিস্টার ও স্ট্যাক** থাকে।
   ```
      ভাগাভাগি করে  :  code, global data, open files, heap
      নিজস্ব থাকে   :  program counter, registers, STACK, thread ID
   ```

   প্রসেস বনাম থ্রেড

   | বিষয় | Process | Thread |
   |---|---|---|
   | মেমরি | **নিজস্ব** ঠিকানা-জগৎ | প্রসেসের ঠিকানা-জগৎ **ভাগাভাগি** করে |
   | ওজন | ভারী (heavyweight) | **হালকা (lightweight)** |
   | তৈরির খরচ | বেশি | **কম** |
   | Context switch | ধীর | **দ্রুত** |
   | একটি ক্র্যাশ করলে | অন্যদের কিছু হয় না | **পুরো প্রসেস মারা যায়** |
   | যোগাযোগ | `IPC` লাগে — ধীর | শেয়ার্ড মেমরি — দ্রুত |
   | নিয়ন্ত্রণ ব্লক | নিজস্ব `PCB` | নিজস্ব `TCB`, PCB ভাগাভাগি |

   সহজ উদাহরণ
   ```
      একটি ওয়ার্ড প্রসেসর = একটি PROCESS

         thread 1 : আপনার টাইপ করা গ্রহণ করে
         thread 2 : পেছনে বানান পরীক্ষা করে
         thread 3 : প্রতি কয়েক মিনিটে auto-save করে

      তিনটিই একই ডকুমেন্ট (shared data) নিয়ে কাজ করছে,
      কিন্তু প্রত্যেকের নিজের কাজের জায়গা (stack) আলাদা।
   ```

   থ্রেডের দুটি প্রকার
   - **User-level thread** — user space-এর লাইব্রেরি পরিচালনা করে। কার্নেল জানেই না। দ্রুত, কিন্তু একটি থ্রেড ব্লক হলে **পুরো প্রসেস ব্লক** হয়ে যায়।
   - **Kernel-level thread** — কার্নেল নিজে শিডিউল করে। ধীর, কিন্তু একটি ব্লক হলে বাকিরা চলতে থাকে এবং **সত্যিকারের সমান্তরাল** কাজ হয়।

   Points to note
   - এক লাইনে সারকথা — **প্রসেস মানে পৃথকীকরণ (isolation), থ্রেড মানে ভাগাভাগি (sharing)**।
   - ভাগাভাগির বিপদ হলো **race condition** — দুটি থ্রেড একই চলকে একসাথে লিখলে ফল অনির্দিষ্ট হয়ে যায়। এটি ঠেকাতে `mutex`, `lock` বা `semaphore` ব্যবহার করতে হয়।

6. **Write down the thread life cycle.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*

   Answer: A thread passes through a fixed set of states during its life, in the same way a process does.

   ![Thread life cycle diagram showing a thread moving from new to runnable when it is started, from runnable to running when the scheduler selects it, into a waiting, timed-waiting or blocked state when it must pause, back to runnable when it is ready again, and finally to terminated when the thread finishes](images/thread-lifecycle-gfg.png)

   *A thread spends its whole life looping between runnable, running and the blocked states. **New** and **terminated** are visited exactly once each. (Diagram: GeeksforGeeks, "Lifecycle and States of a Thread".)*

   **The states**

   | State | What it means |
   |---|---|
   | **New** | The thread object has been created but has not yet been started. It holds no system resources yet |
   | **Runnable / Ready** | It has been started and is ready to run, waiting in the queue for the scheduler to give it the CPU |
   | **Running** | The CPU is actually executing this thread's instructions |
   | **Waiting / Blocked** | It has paused — waiting for a lock, for I/O, or for another thread to signal it. It is **not** competing for the CPU |
   | **Timed Waiting** | The same, but with a time limit — it will wake up by itself when the time expires (`sleep`, timed `wait`) |
   | **Terminated / Dead** | Its work has finished, or it was stopped. It cannot be started again |

   **The transitions**
   ```
      New        -> Runnable    : start() is called
      Runnable   -> Running     : the scheduler dispatches it
      Running    -> Runnable    : its time slice expired, or it yielded
      Running    -> Waiting     : it needs a lock, I/O, or waits on a signal
      Waiting    -> Runnable    : the lock was released, I/O finished,
                                  or another thread notified it
      Running    -> Terminated  : its work finished, or it was killed
   ```

   Written as a diagram
   ```
                     +-----------+
                     |    NEW    |
                     +-----------+
                           | start()
                           v
         +-----------------------------------+
         |            RUNNABLE               |<---------+
         +-----------------------------------+          |
                   | dispatch           ^               |
                   v                    | time slice    | lock freed /
         +-----------------------------------+          | I/O done /
         |            RUNNING                |          | notified
         +-----------------------------------+          |
            | finished               | needs lock       |
            |                        | or I/O           |
            v                        v                  |
      +-------------+       +---------------------+     |
      | TERMINATED  |       | WAITING / BLOCKED   |-----+
      +-------------+       +---------------------+
   ```

   Points to note
   - There is **no direct arrow from Waiting to Running.** A thread that is unblocked always returns to **Runnable** first, and only then can the scheduler pick it. This is the most commonly lost mark on this question.
   - A terminated thread **cannot be restarted**. To run the same work again you must create a new thread object.
   - The states mirror the process states almost exactly, because a thread is simply a lighter unit of the same kind of scheduling.

7. **What is Multi-threading and multi-tasking? Difference between Multi-threading and Multi-tasking?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*

   Answer:

   **Multithreading** is running several **threads inside one process**, all sharing the same memory, so that one application can do several things at once.

   **Multitasking** is running several **separate processes** on one CPU, which takes turns between them so quickly that they appear to run simultaneously.

   | Point | Multithreading | Multitasking |
   |---|---|---|
   | Unit involved | **Threads** within one process | **Processes** (separate programs) |
   | Memory | Threads **share** one address space | Each process has its **own** address space |
   | Scope | Inside **one** application | Across **many** applications |
   | Creation cost | **Low** — lightweight | **High** — heavyweight |
   | Context switch | **Fast** (no page table change) | **Slow** (page tables must be swapped) |
   | Communication | Direct, through shared memory | Needs `IPC` — pipes, message queues |
   | If one fails | The **whole process** can crash | Other processes are unaffected |
   | Purpose | Make **one** application faster and more responsive | Let the user run **many** applications at once |
   | Example | A browser rendering, downloading and running JavaScript at the same time | Word, a browser and a music player all running together |

   Seen side by side
   ```
      MULTITASKING - many PROCESSES, each isolated

         +-----------+  +-----------+  +-----------+
         |   Word    |  |  Browser  |  |   Music   |
         | own memory|  | own memory|  | own memory|
         +-----------+  +-----------+  +-----------+
                \            |             /
                 \           |            /
                  +----> one CPU, time-sliced <----+

      MULTITHREADING - many THREADS, one shared memory

         +---------------------------------------+
         |            ONE PROCESS                |
         |   +--------+ +--------+ +--------+    |
         |   |thread 1| |thread 2| |thread 3|    |
         |   +--------+ +--------+ +--------+    |
         |   shared code, data and open files    |
         +---------------------------------------+
   ```

   How they work together
   - They are **not alternatives**. A real computer does both at once: multitasking runs Word, Chrome and Spotify together, and *inside* Chrome, multithreading runs the renderer, the downloader and the JavaScript engine together.

   Points to note
   - The one-line distinction: **multitasking is between programs; multithreading is inside one program.**
   - Because threads share memory, multithreading is fast but risks **race conditions**, which need locks. Processes never have that problem, because their memory is separate — that safety is exactly what makes multitasking slower.

   Threading against tasking
   ![A process with multiple threads sharing memory, contrasted with separate processes](images/threads-process-gfg.png)

   ***Multitasking** runs several **processes** apparently at once, each with its own memory. **Multithreading** runs several **threads** inside **one** process, sharing its memory. Multitasking isolates; multithreading shares — which makes it faster and more dangerous at the same time. (Diagram: GeeksforGeeks, "Thread in Operating System".)*

8. **(c) What is thread? Give some benefits of multi-threaded programming.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 889-890 (ET: N/A)]*

   Answer:

   **What a thread is**
   - A `thread` is **a single sequence stream within a process** — the smallest unit the operating system can schedule. It is often called a `lightweight process`.
   - Threads of the same process **share** the code, the global data and the open files, but each has its **own program counter, registers and stack**.

   ![Diagram comparing a single-threaded process with a multi-threaded process, showing that the threads inside one process share the same code, data and open files while each thread keeps its own registers and its own stack](images/threads-process-gfg.png)

   *What is duplicated is only the registers and the stack — one set per thread. The code, data and files are shared by all of them, and that single fact explains every benefit and every danger below. (Diagram: GeeksforGeeks, "Difference Between Process and Thread".)*

   **Benefits of multithreaded programming**

   | Benefit | Explanation |
   |---|---|
   | **Responsiveness** | One thread can keep the interface alive while another does slow work. A single-threaded program freezes during every long operation |
   | **Resource sharing** | Threads share memory by default, so exchanging data needs **no system call and no IPC** — it is simply reading the same variable |
   | **Economy** | Creating a thread is far cheaper than creating a process, and switching between threads is much faster, because the address space does not change |
   | **Scalability (multi-core use)** | On a multi-core CPU, threads run in **genuine parallel**. A single-threaded program on an 8-core machine uses only 12.5% of the available power |
   | **Improved performance** | Work that can be split finishes sooner |
   | **Concurrency** | Several activities proceed together inside one application |

   A concrete example
   ```
      A web server receiving 500 requests per second:

      SINGLE-THREADED : handle request 1 completely,
                        then request 2, then request 3 ...
                        -> while reading a file from disk, it
                           serves nobody at all

      MULTITHREADED   : one thread per request
                        -> while one thread waits for disk,
                           the others keep serving
   ```

   The cost of these benefits
   - Threads share memory, so two threads writing the same variable at once cause a **race condition**. Preventing it needs `mutexes`, `locks` or `semaphores`, and careless locking then introduces the risk of **deadlock**.
   - Because there is no memory isolation, **one thread crashing can bring down the whole process**.

   Points to note
   - The one-line summary: **a process means isolation, a thread means sharing.** Every advantage and every danger follows from that.
   - Chrome shows the trade-off clearly: it uses **separate processes per tab** so one broken page cannot kill the browser, and **threads inside each tab** because those parts must share the page's data and be fast.

   Threads inside one process
   ![A process containing several threads that share its code, data and files while each keeps its own registers and stack](images/threads-process-gfg.png)

   *A thread is the smallest unit the scheduler handles — a single path of execution inside a process. Threads of one process **share** its code, data and open files, but each has its own **stack, registers and program counter**. Benefits: cheap creation, fast switching, easy sharing of data, responsiveness, and real parallelism on multiple cores. (Diagram: GeeksforGeeks, "Thread in Operating System".)*

9. **(d) Differentiate between thread and process.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891 (ET: N/A)]*

   Answer: A `process` is a running program with its **own isolated memory**; a `thread` is a unit of execution **inside** a process that **shares** that memory.

   | Point | Process | Thread |
   |---|---|---|
   | Definition | An active program managed by the OS | A single sequence stream **within** a process |
   | Memory | Own address space | **Shares** the process's address space |
   | Weight | **Heavyweight** | **Lightweight** |
   | Creation cost | High — the OS must set up separate resources | Low — it reuses the process's resources |
   | Context switch | **Slow** — page tables must be swapped | **Fast** — the address space does not change |
   | Independence | Isolated; one crashing does not affect others | Dependent; one crashing kills the whole process |
   | Communication | Needs `IPC` — pipes, message queues, shared memory. Slow | Direct through shared memory. Fast |
   | Data sharing | Not shared by default | Shared by default |
   | Control block | Own `PCB` | Shares the PCB; has its own `TCB` |
   | Identifier | `PID` | `TID` |

   What is shared and what is private
   ```
      SHARED by all threads of one process:
         code section, global data, open files, heap

      PRIVATE to each thread:
         program counter, registers, its own STACK, thread ID
   ```

   Why the trade-off exists
   - **Threads are fast because they share.** Two threads exchange data by reading the same variable — no system call needed.
   - **Threads are dangerous because they share.** Two threads writing the same variable at once cause a `race condition`, which must be prevented with a mutex or semaphore. Processes never have this problem, and that safety is exactly what makes them slower.

   A real example
   ```
      Chrome runs each TAB as a separate PROCESS,
      so one broken page cannot crash the whole browser.

      Inside one tab it runs many THREADS - rendering,
      downloading, JavaScript - because those parts must
      share the page's data and must be fast.
   ```

   Points to note
   - The one-line answer: **a process means isolation; a thread means sharing.** Every other difference follows from that.
   - Both have their own program counter, registers and stack. What a thread does **not** get is its own address space — and that is the entire difference.

10. **What is multitasking and multithreading? What are the advantage threads over process?** *[Bangladesh Competition Commission Programmer 2019 compact it 1060 (ET: DU)]*

   Answer:

   **Multitasking** is running several **separate processes** on one CPU, switching between them so quickly that they appear to run at the same time.

   **Multithreading** is running several **threads inside one process**, all sharing the same memory, so that one application can do several things at once.

   | Point | Multitasking | Multithreading |
   |---|---|---|
   | Unit | Processes (separate programs) | Threads inside one process |
   | Memory | Each has its **own** address space | All **share** one address space |
   | Scope | Across many applications | Inside one application |
   | Switch cost | High | **Low** |
   | Communication | Needs `IPC` | Direct, through shared memory |
   | If one fails | Others are unaffected | The whole process can crash |
   | Example | Word, Chrome and Spotify running together | Chrome rendering, downloading and running JavaScript at once |

   **Advantages of threads over processes**

   | Advantage | Why |
   |---|---|
   | **Cheaper to create** | A thread reuses the process's memory, open files and resources. A process needs a whole new address space |
   | **Faster context switching** | Switching threads does not change the page table or memory mappings; switching processes does |
   | **Easy and fast communication** | Threads simply read the same variable. Processes need `IPC` — pipes, message queues or shared memory — which means system calls |
   | **Resource sharing by default** | Code, global data and open files are shared with no extra work |
   | **Better responsiveness** | One thread keeps the user interface alive while another does slow work |
   | **Lower memory use** | Ten threads need one copy of the code and data; ten processes need ten |
   | **Better multi-core use** | Threads of one application can be spread across cores and genuinely run in parallel |

   Seen in numbers
   ```
      Creating a process : expensive - new address space,
                           new page table, copy of resources
      Creating a thread  : cheap     - just a new stack and
                           a small Thread Control Block

      Switching processes: slow  - page tables and TLB must change
      Switching threads  : fast  - same address space, nothing to flush
   ```

   The price of those advantages
   - Shared memory means **race conditions** — two threads writing the same variable at once. Locks, mutexes or semaphores are required, and careless locking leads to **deadlock**.
   - There is **no isolation**: one thread crashing brings down every thread in the process.

   Points to note
   - This is exactly why Chrome uses **both**: separate **processes** per tab for safety, and many **threads** inside each tab for speed.
   - The one-line summary: **threads are cheap and fast because they share; processes are safe but expensive because they do not.**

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

   Answer: `NTFS` stands for **New Technology File System**.

   What it is
   - Microsoft's default file system for Windows since **Windows NT (1993)**, and still the standard for Windows system drives today. It replaced the older `FAT` family.

   What NTFS provides

   | Feature | What it means |
   |---|---|
   | **Journaling** | Changes are logged before they are written. If power fails, the file system can recover quickly instead of being corrupted |
   | **File permissions (ACLs)** | Each file and folder has an access control list saying exactly which users may read, write or execute it |
   | **Encryption (EFS)** | Individual files and folders can be encrypted so other users cannot read them |
   | **Compression** | Files can be stored compressed, transparently to applications |
   | **Large files and volumes** | Supports files far larger than 4 GB, and very large partitions |
   | **Disk quotas** | Limits how much space each user may consume |
   | **Hard links and sparse files** | Advanced features FAT32 never had |

   NTFS compared with FAT32 and exFAT

   | Point | FAT32 | exFAT | **NTFS** |
   |---|---|---|---|
   | Maximum file size | **4 GB** | Very large | **Very large** |
   | Journaling | No | No | **Yes** |
   | Permissions | No | No | **Yes** |
   | Encryption | No | No | **Yes** |
   | Compatibility | Everywhere | Most devices | Windows (read-only on macOS) |
   | Typical use | USB sticks, old devices | Large USB drives, SD cards | **Windows system drive** |

   Points to note
   - The 4 GB limit is why a large film or disk image cannot be copied to a FAT32 USB stick — the file is simply too big for the format. Formatting the stick as exFAT or NTFS fixes it.
   - Modern alternatives: **ReFS** on Windows Server, and **ext4**, **XFS** or **Btrfs** on Linux.

2. **(খ) Unix file system এর প্রকারভেদ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 610 (ET: N/A)]*

   Answer: Unix সব ফাইল ও ডিরেক্টরিকে একটি **একক মূল (`/`) থেকে শুরু হওয়া গাছের মতো কাঠামোয়** সাজায়। সেই গাছের বিভিন্ন জায়গায় বিভিন্ন ধরনের ফাইল সিস্টেম `mount` করা যায়।

   **Unix/Linux ফাইল সিস্টেমের প্রকারভেদ**

   | প্রকার | উদাহরণ | বৈশিষ্ট্য |
   |---|---|---|
   | **সাধারণ ডিস্ক ফাইল সিস্টেম** | `ext2`, `UFS` | সাধারণ ফাইল ও ডিরেক্টরি ডিস্কে রাখে। ext2-তে journaling নেই (১৯৯৩) |
   | **Journaling ফাইল সিস্টেম** | `ext3` (১৯৯৯), `ext4` (২০০৬), `XFS`, `JFS` | লেখার আগে পরিবর্তনগুলো একটি **journal**-এ লিখে রাখে, তাই হঠাৎ বিদ্যুৎ গেলেও দ্রুত ও নিরাপদে পুনরুদ্ধার হয় |
   | **আধুনিক উন্নত ফাইল সিস্টেম** | `Btrfs` (২০০৭), `ZFS` | snapshot, drive pooling, checksum ও self-healing সুবিধা দেয় |
   | **নেটওয়ার্ক ফাইল সিস্টেম** | `NFS`, `CIFS/SMB` | দূরের কম্পিউটারের ডিরেক্টরিকে স্থানীয় ডিরেক্টরির মতো ব্যবহার করতে দেয় |
   | **বিশেষ / ভার্চুয়াল ফাইল সিস্টেম** | `/proc`, `/sys`, `/dev`, `tmpfs` | ডিস্কে কিছু থাকে না; কার্নেলের তথ্য বা ডিভাইসকে ফাইলের রূপে দেখায়। `tmpfs` থাকে RAM-এ |

   প্রধান কয়েকটির তুলনা

   | ফাইল সিস্টেম | সাল | Journaling | বিশেষত্ব |
   |---|---|---|---|
   | **ext2** | ১৯৯৩ | **নেই** | সরল, কিন্তু ক্র্যাশের পর পুনরুদ্ধার ধীর |
   | **ext3** | ১৯৯৯ | **আছে** | online resizing, বড় ডিরেক্টরির জন্য HTree indexing |
   | **ext4** | ২০০৬ | **আছে** | extents, delayed allocation; অধিকাংশ লিনাক্সের ডিফল্ট |
   | **XFS** | ২০০১ (Linux-এ) | **আছে** | ৬৪-বিট, snapshot, online defragmentation; বড় স্টোরেজে ভালো |
   | **Btrfs** | ২০০৭ | **আছে** | snapshot, data scrubbing, self-healing, checksum |

   **সব ধরনের ফাইল সিস্টেম একইভাবে কাজ করে কেন**
   ```
                    ব্যবহারকারীর প্রোগ্রাম
                           |
                           v
                +----------------------+
                |  VFS                 |  Virtual File System
                |  (অভিন্ন ইন্টারফেস)    |
                +----------------------+
                   |      |      |
                   v      v      v
                ext4    XFS    NFS    /proc

      VFS স্তরের কারণেই `ls`, `cp`, `cat` ইত্যাদি কমান্ড
      নিচে কোন ফাইল সিস্টেম আছে তা না জেনেই কাজ করতে পারে।
   ```

   Unix ডিরেক্টরি কাঠামো
   ```
      /          মূল (root) - সবকিছুর শুরু
      /bin       অত্যাবশ্যক কমান্ড
      /etc       সিস্টেমের কনফিগারেশন ফাইল
      /home      ব্যবহারকারীদের ব্যক্তিগত ফোল্ডার
      /var       পরিবর্তনশীল তথ্য - লগ, মেইল, স্পুল
      /usr       ব্যবহারকারীর প্রোগ্রাম ও লাইব্রেরি
      /tmp       অস্থায়ী ফাইল
      /dev       ডিভাইস ফাইল
      /proc      কার্নেল ও প্রসেসের তথ্য (ভার্চুয়াল)
   ```

   Points to note
   - Unix-এ একটি বিখ্যাত নীতি — **"everything is a file"**। কীবোর্ড, প্রিন্টার, এমনকি চলমান প্রসেসও ফাইলের মতো করে পড়া-লেখা করা যায়।
   - উইন্ডোজে প্রতিটি ড্রাইভের আলাদা অক্ষর থাকে (`C:`, `D:`), কিন্তু Unix-এ সব কিছু **একটিমাত্র গাছে** যুক্ত হয় `mount` করে — এটিই দুই ব্যবস্থার মৌলিক পার্থক্য।

3. **কোন ড্রাইভে ‘My Document’ রাখা হয় এবং NTFS কী?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*

   Answer:

   **প্রথম অংশ — "My Documents" কোন ড্রাইভে থাকে**
   - ডিফল্টভাবে **`C:` ড্রাইভে**, অর্থাৎ যে ড্রাইভে উইন্ডোজ ইনস্টল করা আছে (system/boot drive)।
   - সম্পূর্ণ পথ: `C:\Users\<username>\Documents`
   ```
      C:\
       +-- Windows\          অপারেটিং সিস্টেম
       +-- Program Files\    ইনস্টল করা সফটওয়্যার
       +-- Users\
            +-- rahim\
                 +-- Documents\    <- "My Documents"
                 +-- Downloads\
                 +-- Desktop\
                 +-- Pictures\
   ```
   - চাইলে এই ফোল্ডারটিকে অন্য ড্রাইভে সরানো যায় (Properties → Location → Move) — অনেকে `D:` ড্রাইভে সরিয়ে রাখেন, যাতে উইন্ডোজ পুনরায় ইনস্টল করলেও ব্যক্তিগত ফাইল নষ্ট না হয়।

   **দ্বিতীয় অংশ — NTFS কী**
   - `NTFS` = **New Technology File System** — উইন্ডোজের আধুনিক ফাইল সিস্টেম, যা Windows NT (১৯৯৩) থেকে ব্যবহৃত হয়ে আসছে এবং আজও উইন্ডোজের সিস্টেম ড্রাইভের মানদণ্ড।

   NTFS যা দেয়

   | বৈশিষ্ট্য | অর্থ |
   |---|---|
   | **Journaling** | লেখার আগে পরিবর্তন লগে রাখে — হঠাৎ বিদ্যুৎ গেলেও ফাইল সিস্টেম নষ্ট হয় না |
   | **ফাইল পারমিশন (ACL)** | কোন ব্যবহারকারী কোন ফাইল পড়তে/লিখতে পারবে তা নির্দিষ্ট করা যায় |
   | **এনক্রিপশন (EFS)** | আলাদা ফাইল বা ফোল্ডার এনক্রিপ্ট করা যায় |
   | **কম্প্রেশন** | ফাইল সংকুচিত করে রাখা যায় |
   | **বড় ফাইল** | ৪ গিগাবাইটের চেয়ে অনেক বড় ফাইল রাখা যায় |
   | **ডিস্ক কোটা** | প্রতিটি ব্যবহারকারী কতটুকু জায়গা নিতে পারবে তা বেঁধে দেওয়া যায় |

   NTFS বনাম FAT32

   | বিষয় | FAT32 | **NTFS** |
   |---|---|---|
   | সর্বোচ্চ ফাইল আকার | **৪ গিগাবাইট** | কার্যত সীমাহীন |
   | Journaling | নেই | **আছে** |
   | পারমিশন | নেই | **আছে** |
   | এনক্রিপশন | নেই | **আছে** |
   | ব্যবহার | পুরোনো USB ড্রাইভ, ক্যামেরা | **উইন্ডোজের সিস্টেম ড্রাইভ** |

   Points to note
   - এই ৪ গিগাবাইটের সীমার কারণেই একটি বড় সিনেমা বা ISO ফাইল FAT32 পেনড্রাইভে কপি হয় না। ড্রাইভটিকে **exFAT** বা **NTFS**-এ ফরম্যাট করলেই সমস্যা মিটে যায়।
   - লিনাক্সের সমতুল্য ফাইল সিস্টেম **ext4**, আর আধুনিক উইন্ডোজ সার্ভারে **ReFS** ব্যবহৃত হয়।

4. **A file system with 300 GB uses a file descriptor with 8 direct block address, 1 indirect block address and 1 doubly indirect block address. The size of each disk block is 128 Bytes and the size of each disk block address is 8 Bytes. The maximum possible file size in this file system.** *[BAUST Assistant Programmer 2021 compact it 917 (ET: N/A)]*

   Answer: **Maximum file size = 35,840 bytes ≈ 35 KB.**

   Given
   ```
      Block size           = 128 bytes
      Block address size   = 8 bytes
      Direct addresses     = 8
      Single indirect      = 1
      Double indirect      = 1
   ```

   **Step 1 — how many addresses fit in one block?**
   ```
      addresses per block = block size / address size
                          = 128 / 8
                          = 16 addresses
   ```
   This single number drives the whole calculation.

   **Step 2 — the three parts**

   | Part | Working | Data blocks reached | Bytes |
   |---|---|---|---|
   | **8 direct** | 8 blocks directly | 8 | 8 × 128 = **1,024** |
   | **1 single indirect** | points to 1 block of 16 addresses | 16 | 16 × 128 = **2,048** |
   | **1 double indirect** | points to 16 indirect blocks, each with 16 addresses | 16 × 16 = 256 | 256 × 128 = **32,768** |

   **Step 3 — add them**
   ```
      Direct          :      1,024 bytes
      Single indirect :      2,048 bytes
      Double indirect :     32,768 bytes
      ------------------------------------
      MAXIMUM FILE SIZE :   35,840 bytes   (= 35 KB)
   ```

   How the indirect levels actually work
   ```
      DIRECT (8 of them)
         inode -> data block           8 blocks

      SINGLE INDIRECT (1)
         inode -> index block -> 16 data blocks

      DOUBLE INDIRECT (1)
         inode -> index block -> 16 index blocks
                                   |
                                   each -> 16 data blocks
                                = 256 data blocks
   ```

   The general formula
   ```
      Let  n = addresses per block = block size / address size

      Max size = ( D  +  n  +  n^2  +  n^3 ) x block size

         D   = number of direct pointers
         n   = from the single   indirect block
         n^2 = from the double   indirect block
         n^3 = from the triple   indirect block (if present)

      Here :  ( 8 + 16 + 256 ) x 128  =  280 x 128  =  35,840 bytes
   ```

   Points to note
   - The **300 GB disk size is a red herring**. The question asks for the largest file the *addressing scheme* can describe, not how much the disk holds. The answer would be the same on a 1 TB disk.
   - Always compute **addresses per block** first. Nearly every mistake in this type of question comes from skipping that step or from mixing up blocks with bytes.

5. **(খ) Direct or Random Access File-প্রক্রিয়াকরণ চিত্রসহ বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095 (ET: N/A)]*

   Answer: **Direct (Random) Access File** এমন একটি ফাইল, যেখানে প্রোগ্রাম **যেকোনো রেকর্ড সরাসরি পড়তে বা লিখতে পারে** — তার আগের রেকর্ডগুলো পড়ার দরকার হয় না। রেকর্ডের ঠিকানা হিসাব করে সরাসরি সেখানে পৌঁছানো যায়।

   **চিত্রসহ প্রক্রিয়াকরণ**
   ```
      ধাপ ১              ধাপ ২                    ধাপ ৩
      +-----------+   +---------------------+   +------------------+
      | Record    |-->| ঠিকানা হিসাব          |-->| ডিস্কে সরাসরি      |
      | key / নম্বর |   | offset =            |   | সেই offset-এ যাও  |
      | (যেমন ৫)   |   |   (key-1) x          |   |                  |
      +-----------+   |   record size        |   +------------------+
                      +---------------------+            |
                                                         v
                                                +------------------+
                                                | রেকর্ড পড়া/লেখা   |
                                                +------------------+


      ডিস্কে ফাইলটি দেখতে এরকম :

      +--------+--------+--------+--------+--------+
      | রেকর্ড ১ | রেকর্ড ২ | রেকর্ড ৩ | রেকর্ড ৪ | রেকর্ড ৫ |
      +--------+--------+--------+--------+--------+
      0        50       100      150      200      offset (বাইট)
                                          ^
                                          |
                        রেকর্ড ৫ চাই? offset = (5-1) x 50 = 200
                        সরাসরি ২০০ বাইটে লাফ দাও - মাঝেরগুলো
                        স্পর্শ করার দরকারই নেই।
   ```

   কেন সম্ভব
   - ডিস্ক একটি **random-access যন্ত্র** — হেড যেকোনো ট্র্যাকে সরাসরি যেতে পারে। টেপ (tape) তা পারে না, তাই টেপে কেবল sequential access সম্ভব।

   **তিনটি প্রধান file access পদ্ধতির তুলনা**

   | পদ্ধতি | কীভাবে কাজ করে | সুবিধা | অসুবিধা |
   |---|---|---|---|
   | **Sequential** | শুরু থেকে একটির পর একটি রেকর্ড পড়া; পয়েন্টার নিজে এগোয় | সরল; সংরক্ষণের ক্রম মেনে চলে; নষ্ট হওয়ার ঝুঁকি কম | নির্দিষ্ট রেকর্ড খোঁজা ধীর; মাঝখানে ঢোকানো কঠিন |
   | **Direct / Random** | ব্লক নম্বর বা হিসাব করা offset দিয়ে সরাসরি পৌঁছানো | **তাৎক্ষণিক প্রবেশ**; গড় access সময় কম | বাস্তবায়ন জটিল; ঠিকানার জন্য বাড়তি জায়গা লাগে |
   | **Indexed Sequential** | একটি index (বইয়ের সূচিপত্রের মতো) দেখে তারপর সরাসরি ব্লকে যাওয়া | দ্রুত খোঁজা; sequential ও random দুটোই সমর্থন করে | index রাখতে জায়গা লাগে; প্রতিবার তথ্য ও index দুটোই হালনাগাদ করতে হয় |

   কোথায় ব্যবহৃত হয়
   - **ব্যাংক হিসাব ফাইল** — হিসাব নম্বর দিয়েই সরাসরি রেকর্ডে পৌঁছানো যায়।
   - **এয়ারলাইন রিজার্ভেশন**, **ডেটাবেস**, **অনলাইন লেনদেন** — যেখানেই একটি নির্দিষ্ট রেকর্ড সঙ্গে সঙ্গে দরকার।

   Points to note
   - Direct access কাজ করে সবচেয়ে ভালো যখন সব রেকর্ড **সমান মাপের (fixed-length)** হয়, কারণ তখনই `offset = (key − 1) × record size` সূত্রটি খাটে। রেকর্ড অসমান হলে একটি **index** লাগে — আর সেখান থেকেই Indexed Sequential পদ্ধতির জন্ম।
   - পরীক্ষায় তিনটি পদ্ধতির নাম একসাথে মনে রাখুন — **Sequential, Direct/Random, Indexed Sequential**।

6. **(a) An I/O system with a simple disk gets an average 50 I/O requests per second and average time for a disk to serve an I/O request is 10ms. Calculate the utilization of I/O system.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*

   Answer: **The I/O system is 50% utilised.**

   Given
   ```
      Arrival rate       : 50 I/O requests per second
      Average service time : 10 ms per request  =  0.01 second
   ```

   **Step 1 — convert service time into a service rate**
   ```
      If one request takes 0.01 second, then in one second the
      disk can serve:

         service rate (mu) = 1 / 0.01 = 100 requests per second
   ```

   **Step 2 — apply the utilisation formula**
   ```
      Utilisation (rho) = arrival rate / service rate
                        = lambda / mu

                        = 50 / 100

                        = 0.5   =   50 %
   ```

   **Answer: utilisation = 0.5, that is 50%.**

   What that actually means
   ```
      In every second, the disk spends:

         50 requests x 10 ms = 500 ms  BUSY serving
         the remaining        500 ms  IDLE

      -> busy half the time, idle half the time.
   ```

   | Quantity | Symbol | Value |
   |---|---|---|
   | Arrival rate | λ | 50 requests/sec |
   | Service time | — | 10 ms = 0.01 s |
   | Service rate | μ | 100 requests/sec |
   | **Utilisation** | **ρ = λ/μ** | **0.5 = 50%** |

   Why utilisation must stay below 1
   ```
      rho < 1  :  the disk can keep up; the queue stays bounded
      rho = 1  :  the disk is saturated; the queue grows without limit
      rho > 1  :  requests arrive faster than they can be served -
                  the queue grows forever and the system collapses

      This is why systems are sized for about 50-70% utilisation,
      not 95%. Near saturation, waiting time rises sharply even
      for a tiny increase in load.
   ```

   The related queueing results (M/M/1)
   ```
      Average number in the system : L  = rho / (1 - rho)
                                        = 0.5 / 0.5 = 1 request

      Average time in the system   : W  = 1 / (mu - lambda)
                                        = 1 / (100 - 50)
                                        = 0.02 s = 20 ms

      Note that W (20 ms) is TWICE the service time (10 ms) -
      half of it is service, half is waiting in the queue,
      even at only 50% utilisation.
   ```

   Points to note
   - Always **convert service time into a service rate first**. Dividing 50 by 10 directly gives 5, which is meaningless — the units must match before dividing.
   - Utilisation is a **ratio with no unit**, usually written as a decimal or a percentage. If a calculation gives a value greater than 1, the system is overloaded, not 150% efficient.

7. **Explain inode data structures in Linux OS.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220-1221 (ET: N/A)]*

   Answer: An `inode` (index node) is the data structure Unix and Linux use to store **everything about a file except its name and its contents**. Every file and directory has exactly one inode.

   Why it exists
   - The file system needs somewhere to record who owns a file, how big it is, who may read it, and **where on the disk its data blocks are**. That record is the inode.
   - Inodes are created when the file system is formatted, and their number is fixed. **The number of inodes caps how many files the file system can hold**, no matter how much free space remains.

   **What an inode stores**

   | Field | What it holds |
   |---|---|
   | **File type** | Regular file, directory, symbolic link, device file |
   | **Permissions** | The `rwx` bits for owner, group and others |
   | **Owner UID** | The numeric user ID of the owner |
   | **Group GID** | The numeric group ID |
   | **File size** | In bytes |
   | **Timestamps** | `atime` (last access), `mtime` (last data modification), `ctime` (last inode change) |
   | **Link count** | How many directory entries point to this inode |
   | **Block pointers** | Direct, single indirect, double indirect and triple indirect pointers to the data blocks |

   **What an inode does NOT store**
   ```
      - The FILE NAME       -> kept in the DIRECTORY entry,
                               which maps  name -> inode number

      - The FILE CONTENTS   -> kept in the DATA BLOCKS that the
                               pointers refer to
   ```
   This separation is what makes **hard links** possible: two different names in two different directories can point to the same inode number, and the file has one set of data with a link count of 2.

   **How the block pointers reach large files**
   ```
      DIRECT (usually 12)
         inode -> data block                      small files

      SINGLE INDIRECT
         inode -> index block -> data blocks

      DOUBLE INDIRECT
         inode -> index block -> index blocks -> data blocks

      TRIPLE INDIRECT
         inode -> index -> index -> index -> data blocks
                                                 largest files
   ```
   - Small files are reached entirely through the direct pointers, which is fast — one disk read gets you the data. Only very large files pay the cost of the extra indirection levels.

   Seeing inodes in practice
   ```bash
      ls -i file.txt        # show the inode number
      stat file.txt         # show every inode field
      df -i                 # how many inodes are used and free
   ```
   ```
      $ ls -i file.txt
      1835012 file.txt

      $ stat file.txt
        File: file.txt
        Size: 2048       Blocks: 8      IO Block: 4096   regular file
      Device: 801h/2049d Inode: 1835012 Links: 1
      Access: (0644/-rw-r--r--)  Uid: ( 1000/ rahim)  Gid: ( 1000/ rahim)
   ```

   Points to note
   - A disk can report **"No space left on device"** while `df` shows free space — because the **inodes** have run out, not the blocks. This happens on servers that create millions of tiny files, and `df -i` is the command that diagnoses it.
   - The **superblock** holds the file system's own metadata — where the inode table is, and which inodes and blocks are free. It sits at a fixed location and is usually replicated, because losing it would make the whole file system unreadable.

   The inode
   ![The structure of a Linux inode, holding file metadata and pointers to direct, single, double and triple indirect data blocks](images/inode-structure.webp)

   *An **inode** holds everything about a file **except its name**: type, permissions, owner, size, timestamps, link count and the pointers to its data blocks. The name lives in the **directory**, which is just a table mapping names to inode numbers — which is precisely why hard links work, and why renaming a file does not touch its data. The pointer scheme is direct blocks plus single, double and triple indirect blocks, so small files are fast and very large files are still addressable. (Diagram: GeeksforGeeks, "Inode in Operating System".)*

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
   ```
                        +-----------+
                        |    NEW    |
                        +-----------+
                              | admitted
                              v
            +-----------------------------------+
            |              READY                |<---------+
            +-----------------------------------+          |
                      | dispatch           ^               |
                      v                    | interrupt /   | I/O or
            +-----------------------------------+          | event done
            |             RUNNING               |          |
            +-----------------------------------+          |
               | exit                   | I/O or           |
               |                        | event wait       |
               v                        v                  |
         +-------------+         +-----------------+       |
         | TERMINATED  |         |     WAITING     |-------+
         +-------------+         +-----------------+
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

   Answer: `Multithreading` is running several **threads inside one process**, all sharing the same memory and resources, so that one application can do several things at the same time.

   **Why it is used in programming**

   | Reason | Explanation |
   |---|---|
   | **Responsiveness** | Slow work goes on a background thread while the interface thread keeps answering the user. Without this, a program freezes during every long operation |
   | **Use of multi-core CPUs** | A single-threaded program on an 8-core machine uses **one** core — 12.5% of the available power. Threads spread the work across all of them |
   | **Resource sharing** | Threads share memory by default, so they exchange data by reading the same variable — **no system call, no IPC** |
   | **Economy** | Creating a thread is far cheaper than creating a process, and switching between threads is much faster because the address space does not change |
   | **Scalability** | Add cores, and a well-threaded program gets faster without being rewritten |
   | **Concurrency** | Several activities proceed together inside one application |

   **Advantages in software development**

   **1. Responsive user interfaces**
   ```
      SINGLE-THREADED : click "Export" -> the whole window freezes
                        for 30 seconds while the file is written

      MULTITHREADED   : click "Export" -> a worker thread writes
                        the file while the UI thread keeps drawing
                        a progress bar and accepting clicks
   ```

   **2. Higher throughput on servers**
   - A web server gives each incoming request its own thread. While one thread waits for a database reply, the others keep serving. A single-threaded server would serve nobody during that wait.

   **3. Cheaper than multiple processes**

   | | Process | Thread |
   |---|---|---|
   | Creation cost | High — new address space, new page table | **Low** — just a stack and a small `TCB` |
   | Context switch | Slow — page tables and TLB must change | **Fast** — same address space |
   | Communication | Needs `IPC` — a system call | **Direct** — shared memory |
   | Memory for 10 of them | 10 copies of code and data | **One** copy, shared |

   **4. Natural fit for real problems**
   - A game draws graphics on one thread, computes physics on another, and plays audio on a third. A browser renders, downloads and runs JavaScript at the same time. These are genuinely independent activities, so threads express them directly.

   **The costs, which a developer must plan for**
   - **Race conditions** — two threads writing the same variable at once produce an unpredictable result. Shared data must be protected with a `mutex`, `lock` or `semaphore`.
   - **Deadlock** — careless locking makes two threads wait on each other forever. The standard cure is to always acquire locks in the same global order.
   - **No isolation** — one thread crashing brings down the **whole process**, because there is no memory barrier between them.
   - **Harder to debug** — a bug that depends on timing may appear once in a thousand runs.

   Points to note
   - The one-line summary: **threads are fast because they share memory, and dangerous for exactly the same reason.**
   - Chrome shows how real software balances this: **separate processes per tab** for safety, and **many threads inside each tab** for speed.

3. **What are the five states of a process in an operating system?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

   Answer: The five states of a process are **New, Ready, Running, Waiting (Blocked) and Terminated**.

   ![Process state diagram showing a process moving from new to ready, ready to running when the scheduler dispatches it, running back to ready on interrupt, running to waiting when it needs I/O, waiting back to ready when the I/O completes, and running to terminated when it finishes](images/process-states-gfg.webp)

   *The loop between ready, running and waiting is where a process spends nearly all of its life. New and terminated are visited exactly once each. (Diagram: GeeksforGeeks, "States of a Process in Operating Systems".)*

   | # | State | What it means | Where the process is |
   |---|---|---|---|
   | 1 | **New** | The process is being created; the OS is building its `PCB` | Secondary storage |
   | 2 | **Ready** | It has everything it needs **except the CPU**, and is waiting its turn | Main memory, in the **ready queue** |
   | 3 | **Running** | The CPU is executing its instructions right now | On the CPU |
   | 4 | **Waiting / Blocked** | It cannot continue until some event happens — I/O, user input, a resource becoming free | Main memory, in a **device queue** |
   | 5 | **Terminated** | It has finished or been killed; the PCB is deleted and resources are freed | Removed |

   The transitions between them
   ```
      New      -> Ready       : admitted; memory allocated, PCB ready
      Ready    -> Running     : DISPATCH - the scheduler picks it
      Running  -> Ready       : PREEMPTION - quantum expired, or a
                                higher-priority process arrived
      Running  -> Waiting     : it requested I/O or an unavailable resource
      Waiting  -> Ready       : the awaited event has completed
      Running  -> Terminated  : it finished, or was killed
   ```

   A life story, concretely
   ```
      You double-click a text editor.

      NEW        : the OS reads the file and builds a PCB
      READY      : it joins the queue, waiting for a CPU slot
      RUNNING    : the CPU executes it; the window appears
      WAITING    : you have not typed anything - it waits for the keyboard
      READY      : you press a key; the event has completed
      RUNNING    : it processes your keystroke
      ... this loop repeats for hours ...
      TERMINATED : you close the window
   ```

   Points to note
   - **There is no direct Waiting → Running arrow.** An unblocked process always returns to **Ready** first; only then can the scheduler choose it. This is the most commonly lost mark on this question.
   - **Ready means "give me the CPU and I will run"; Waiting means "the CPU is useless to me right now".** Giving the CPU to a waiting process would waste it entirely.
   - Two extra states appear when memory is short — **Suspended Ready** and **Suspended Wait** — where the process is swapped out to disk by the **medium-term scheduler**.

### Hardware & Microprocessor Comparisons (3)

1. **Write advantages of Microcontroller over Microprocessor. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 313]]*

   Answer: A **microcontroller** puts the CPU, RAM, ROM, timers and I/O ports **all on one chip**. A **microprocessor** contains only the CPU core and needs external chips for everything else.

   ```
      MICROPROCESSOR                      MICROCONTROLLER

      +----------+                        +-------------------------+
      |   CPU    |                        |  CPU | RAM | ROM        |
      +----------+                        |  Timers | I/O | ADC     |
       |   |   |                          |  Serial ports           |
       v   v   v                          +-------------------------+
      RAM ROM I/O   (separate chips)       everything on ONE chip
      on the motherboard
   ```

   **Advantages of a microcontroller over a microprocessor**

   | # | Advantage | Why |
   |---|---|---|
   | 1 | **Smaller and cheaper** | One chip replaces four or five. No external memory bus to route, so the circuit board is far smaller and manufacturing costs much less |
   | 2 | **Very low power consumption** | It runs on milliwatts, and has sleep modes. This is what makes battery-powered devices and IoT sensors possible at all |
   | 3 | **Built for real-time control** | On-chip timers, counters, interrupts, `ADC` and `PWM` give fast, predictable response — exactly what control applications need |
   | 4 | **Faster internal access** | Memory is on the same chip, so there is no external bus delay between CPU and RAM |
   | 5 | **Simpler design** | Fewer components means fewer connections, fewer solder joints, and therefore **higher reliability** |
   | 6 | **Ready-made peripherals** | `UART`, `SPI`, `I2C`, ADC and PWM are already inside, so no extra interface chips are needed |

   The full comparison

   | Point | Microprocessor | Microcontroller |
   |---|---|---|
   | Contains | **Only the CPU** | CPU + RAM + ROM + timers + I/O |
   | External chips needed | **Yes** — RAM, ROM, I/O | **No** |
   | Cost | Higher (system cost) | **Lower** |
   | Power | Watts | **Milliwatts** |
   | Memory | Large, external, expandable | Small, internal, fixed |
   | Processing power | **Much higher** | Lower |
   | Designed for | **General-purpose** computing | **One dedicated task** |
   | Operating system | Needs one (Windows, Linux) | Often none, or a small RTOS |
   | Examples | Intel Core i7, AMD Ryzen, ARM Cortex-A | **8051**, PIC, AVR (Arduino), ARM Cortex-M, ESP32 |
   | Used in | PCs, laptops, servers, smartphones | Washing machines, microwaves, cars, remote controls, IoT sensors |

   Points to note
   - A microcontroller is sometimes called a **"computer on a chip"** or a **single-chip computer** — that phrase alone captures the whole advantage.
   - The trade-off runs the other way too: a microcontroller cannot run a browser or a database. **Choose a microcontroller for a dedicated control task; choose a microprocessor for general computing.**

2. **Computer A has a 2 GHz processor and takes 250 picoseconds to execute a single instruction, while Computer B has a 2.5 GHz processor and takes 500 picoseconds per instruction. Which computer is faster?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 437]]*

   Answer: **Computer A is faster**, by a factor of 2.

   The key insight
   - **Clock frequency alone does not decide speed.** What matters is the **actual time taken per instruction**, and the question gives that directly for both machines.

   Given
   ```
      Computer A : 2.0 GHz processor , 250 picoseconds per instruction
      Computer B : 2.5 GHz processor , 500 picoseconds per instruction

      1 picosecond = 10^-12 seconds
   ```

   **Comparison by time per instruction — lower is better**
   ```
      Computer A : 250 ps per instruction
      Computer B : 500 ps per instruction

      Speedup = T_B / T_A = 500 / 250 = 2

      ->  Computer A is TWICE as fast as Computer B
   ```

   **Comparison by instructions per second — higher is better**
   ```
      Computer A : 1 / (250 x 10^-12) = 4 x 10^9  = 4 billion instr/sec
      Computer B : 1 / (500 x 10^-12) = 2 x 10^9  = 2 billion instr/sec

      Same conclusion : A executes twice as many instructions per second.
   ```

   | | Computer A | Computer B |
   |---|---|---|
   | Clock frequency | 2.0 GHz | 2.5 GHz (**higher**) |
   | Time per instruction | **250 ps** | 500 ps |
   | Instructions per second | **4 billion** | 2 billion |
   | **Verdict** | **Faster** | Slower |

   **Why the higher clock speed loses**
   ```
      Clock period of A = 1 / 2.0 GHz = 500 ps
      Clock period of B = 1 / 2.5 GHz = 400 ps

      Cycles per instruction (CPI):
         A : 250 ps / 500 ps = 0.5 cycles   (a superscalar CPU can
                                             finish 2 instructions
                                             per cycle)
         B : 500 ps / 400 ps = 1.25 cycles

      A does more work PER CYCLE, which more than cancels out
      B's faster clock.
   ```

   The equation behind it all
   ```
      CPU time = Instruction Count  x  CPI  x  Clock cycle time

      A high clock rate lowers the LAST term, but a high CPI
      raises the MIDDLE one. Only the product matters.
   ```

   Points to note
   - This is called the **"megahertz myth"** — judging a processor by its clock speed alone. It is why a 3 GHz modern CPU easily beats a 3.8 GHz CPU from ten years ago: architecture, pipelining and cache changed the CPI, not the clock.
   - When a question gives you **time per instruction directly**, use it. Do not be distracted by the clock frequency — it is there precisely to mislead.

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

   Answer: Software engineering is difficult less because of code than because of **people, changing requirements and time pressure**. The major challenges are below, each with its effect and how it is reduced.

   **1. Changing requirements and scope creep**
   - **The challenge:** Customers rarely know exactly what they want at the start, and they keep adding features after development has begun.
   - **Effect on the process:** Deadlines slip, budgets overrun, and code written for the old requirement has to be thrown away. *Example — a bank asks for a loan module, then halfway through adds Islamic-banking rules, which changes the whole interest calculation.*
   - **Mitigation:** Use **iterative methods** (Agile, Scrum) so requirements are revisited every sprint; set up a **Change Control Board** so every change is costed and approved; freeze the requirements for each sprint even if not for the project.

   **2. Poor or incomplete requirements gathering**
   - **The challenge:** Stakeholders describe the process they *think* they follow, not the one they actually follow.
   - **Effect:** The team builds the wrong thing correctly — the most expensive kind of failure, because it is only discovered at delivery.
   - **Mitigation:** Combine **interviews, observation, document analysis and prototyping**; show a working mock-up early; write an **SRS** and have the customer sign it off.

   **3. Technical debt and legacy code**
   - **The challenge:** Quick fixes made under deadline pressure accumulate into code nobody dares to change.
   - **Effect:** Every new feature takes longer than the last; bugs reappear; new developers take months to become productive.
   - **Mitigation:** Allocate time each sprint to **refactoring**; enforce **code review**; build an automated test suite so changes can be made safely.

   **4. Unrealistic schedules and estimation**
   - **The challenge:** Estimates are made by people who want the contract, under pressure to sound competitive.
   - **Effect:** Overtime, exhausted developers, skipped testing, and a buggy release. **Brooks's Law** applies: *adding people to a late project makes it later*, because the new people must be trained by the people already behind.
   - **Mitigation:** Estimate from **historical data** rather than optimism; use **function points** or **COCOMO**; break work into small pieces that can be measured; keep a buffer.

   **5. Communication and coordination**
   - **The challenge:** Developers, testers, designers, management and the customer all use different vocabulary, and large or distributed teams multiply the problem.
   - **Effect:** Features built twice, interfaces that do not fit together, and misunderstandings found only during integration.
   - **Mitigation:** Daily stand-ups, a **single source of truth** for documents, clearly defined interfaces agreed up front, and a shared issue tracker.

   **6. Testing and quality assurance**
   - **The challenge:** Exhaustive testing is impossible, and testing is the first thing cut when the schedule slips.
   - **Effect:** Defects reach production, where fixing them costs far more than it would have during development.
   - **Mitigation:** **Automated unit tests**, continuous integration, test-driven development, and code coverage targets.

   **7. Security**
   - **The challenge:** Security is treated as something to add at the end rather than designed in.
   - **Effect:** SQL injection, exposed credentials, data breaches — and a breach costs far more than the whole project.
   - **Mitigation:** Threat modelling during design, secure coding standards, dependency scanning, penetration testing before release.

   **8. Maintenance**
   - **The challenge:** Most of a system's cost comes **after** it is delivered, not before.
   - **Effect:** A badly documented system becomes impossible to hand over when the original developers leave.
   - **Mitigation:** Clear documentation, readable code, meaningful commit messages, and designing for change from the start.

   How these costs compound
   ```
      The cost of fixing a defect rises sharply with how late it
      is found:

         found during REQUIREMENTS  ->  1x
         found during DESIGN        ->  5x
         found during CODING        ->  10x
         found during TESTING       ->  50x
         found in PRODUCTION        ->  100x or more

      This single fact is why early requirements work, code
      review and automated testing pay for themselves.
   ```

   Points to note
   - The common thread in almost all of these is **communication**, not technology. Most failed projects fail because the right people did not agree on the right thing early enough.
   - Classic reading on this is Fred Brooks's *The Mythical Man-Month*, which is where Brooks's Law and the "no silver bullet" argument come from.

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

   Given
   ```
      Process   AT   BT          Round Robin, quantum = 2
        P1       0    5
        P2       1    4
        P3       2    2
   ```

   **Working out the Gantt chart**
   ```
      t=0   Queue: [P1]          P1 runs 0-2, 3 units left
            (P2 arrives at t=1, P3 arrives at t=2)
      t=2   P1's quantum is over. Queue order: P2, P3 arrived
            BEFORE P1 was put back, so P1 goes to the END.
            Queue: [P2, P3, P1]
            P2 runs 2-4, 2 units left   ->  Queue: [P3, P1, P2]
      t=4   P3 runs 4-6, needs only 2   ->  P3 FINISHES at 6
            Queue: [P1, P2]
      t=6   P1 runs 6-8, 1 unit left    ->  Queue: [P2, P1]
      t=8   P2 runs 8-10, needs only 2  ->  P2 FINISHES at 10
            Queue: [P1]
      t=10  P1 runs 10-11               ->  P1 FINISHES at 11
   ```

   **Gantt chart**
   ```
   | P1 | P2 | P3 | P1 | P2 | P1 |
   0    2    4    6    8    10   11
   ```

   **Results**

   | Process | AT | BT | CT | TAT = CT − AT | WT = TAT − BT | RT = first start − AT |
   |---|---|---|---|---|---|---|
   | **P1** | 0 | 5 | **11** | 11 − 0 = **11** | 11 − 5 = **6** | 0 − 0 = **0** |
   | **P2** | 1 | 4 | **10** | 10 − 1 = **9** | 9 − 4 = **5** | 2 − 1 = **1** |
   | **P3** | 2 | 2 | **6** | 6 − 2 = **4** | 4 − 2 = **2** | 4 − 2 = **2** |

   Averages
   ```
      Average turnaround time = (11 + 9 + 4) / 3 = 24 / 3 = 8.00
      Average waiting time    = ( 6 + 5 + 2) / 3 = 13 / 3 = 4.33
      Average response time   = ( 0 + 1 + 2) / 3 =  3 / 3 = 1.00
   ```

   The formulas
   ```
      Completion Time (CT) : when the process finishes
      Turnaround Time      : TAT = CT - AT
      Waiting Time         : WT  = TAT - BT
      Response Time        : RT  = time it FIRST got the CPU - AT
   ```

   Points to note
   - The whole question turns on **queue order at a preemption**. When a running process is preempted, any process that arrived *during* its slice joins the queue **before** it. Getting this wrong is the usual source of error.
   - **P3 finishes at t = 6, not later** — its burst time is only 2, so one quantum completes it. Never give a process a second slice after its remaining time has reached zero.
   - **Response time differs from waiting time.** Round Robin's strength is a low *response* time (every process is touched early), even though its *waiting* time is worse than SJF.

4. **There are 3 tasks P1, P2, and P3. Apply the round-robin scheduling algorithm with quantum size-20 to schedule the tasks in a single core machine. Calculate the turnaround time for each task.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*

   | Task | Arrival time (ms) | Duration (ms) |
   |---|---|---|
   | P1 | 0 | 40 |
   | P2 | 5 | 40 |
   | P3 | 10 | 20 |

   Answer:

   Given
   ```
      Task   Arrival (ms)   Duration (ms)      Round Robin, quantum = 20
       P1         0              40
       P2         5              40
       P3        10              20
   ```

   **Working out the Gantt chart**
   ```
      t=0    Queue: [P1]             P1 runs 0-20, 20 ms left
             (P2 arrives t=5, P3 arrives t=10 - both join the queue
              while P1 is still running)
      t=20   P1's quantum ends. Queue: [P2, P3, P1]
             P2 runs 20-40, 20 ms left   ->  Queue: [P3, P1, P2]
      t=40   P3 runs 40-60, needs only 20  ->  P3 FINISHES at 60
             Queue: [P1, P2]
      t=60   P1 runs 60-80, 0 left         ->  P1 FINISHES at 80
             Queue: [P2]
      t=80   P2 runs 80-100                ->  P2 FINISHES at 100
   ```

   **Gantt chart**
   ```
   |  P1  |  P2  |  P3  |  P1  |  P2  |
   0     20     40     60     80    100
   ```

   **Turnaround time for each task**

   | Task | AT | Duration | CT | **TAT = CT − AT** |
   |---|---|---|---|---|
   | **P1** | 0 | 40 | 80 | 80 − 0 = **80 ms** |
   | **P2** | 5 | 40 | 100 | 100 − 5 = **95 ms** |
   | **P3** | 10 | 20 | 60 | 60 − 10 = **50 ms** |

   ```
      Average turnaround time = (80 + 95 + 50) / 3 = 225 / 3 = 75 ms
   ```

   Waiting times, for completeness
   ```
      WT = TAT - Burst Time

         P1 : 80 - 40 = 40 ms
         P2 : 95 - 40 = 55 ms
         P3 : 50 - 20 = 30 ms

      Average waiting time = (40 + 55 + 30) / 3 = 41.67 ms
   ```

   Points to note
   - **P3 finishes in one quantum** because its duration (20 ms) exactly equals the quantum. It is never scheduled again.
   - Queue order is the whole of Round Robin. A process preempted at time *t* goes to the **back** of the queue, **behind** anything that arrived while it was running.
   - The **quantum size** decides everything: a very large quantum turns Round Robin into **FCFS**; a very small one gives smooth response but wastes time in **context switches**.

5. **Calculate the average waiting time.** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*

   | Process | Burst Time |
   |---|---|
   | P1 | 21 |
   | P2 | 3 |
   | P3 | 6 |

   Answer: The question gives only burst times in a fixed order and names no algorithm, so **FCFS** (First Come First Served) is used — the standard default. **SJF** is worked out afterwards for comparison.

   Given
   ```
      Process   Burst Time
        P1          21
        P2           3
        P3           6
   ```

   **(a) FCFS — served in the given order P1, P2, P3**

   Gantt chart
   ```
   |      P1      |  P2  |   P3   |
   0             21     24       30
   ```

   | Process | BT | CT | WT = CT − BT |
   |---|---|---|---|
   | **P1** | 21 | 21 | 21 − 21 = **0** |
   | **P2** | 3 | 24 | 24 − 3 = **21** |
   | **P3** | 6 | 30 | 30 − 6 = **24** |

   ```
      Average waiting time = (0 + 21 + 24) / 3  =  45 / 3  =  15 ms
   ```

   **(b) SJF — shortest job first, for comparison**

   Order becomes P2 (3), P3 (6), P1 (21).
   ```
   |  P2  |   P3   |      P1      |
   0      3        9             30
   ```

   | Process | BT | CT | WT |
   |---|---|---|---|
   | **P2** | 3 | 3 | **0** |
   | **P3** | 6 | 9 | **3** |
   | **P1** | 21 | 30 | **9** |

   ```
      Average waiting time = (0 + 3 + 9) / 3  =  12 / 3  =  4 ms
   ```

   **The comparison — and why it matters**
   ```
      FCFS : 15 ms average waiting time
      SJF  :  4 ms average waiting time     - nearly 4x better
   ```
   - FCFS suffers from the **convoy effect**: one long job (P1, 21 ms) arrives first and makes every short job behind it wait. SJF puts the short jobs first, so their waiting time collapses, and the long job's own waiting time rises only a little.
   - **SJF is provably optimal** for minimum average waiting time — no other non-preemptive algorithm can beat it. Its drawback is that burst times must be known in advance, and long jobs can **starve** if short ones keep arriving.

   The formulas
   ```
      Completion Time (CT) : when the process finishes
      Turnaround Time      : TAT = CT - AT      (here AT = 0 for all)
      Waiting Time         : WT  = TAT - BT  =  CT - BT
   ```

   Points to note
   - Always **state the algorithm you assumed** when the question does not say. Writing "FCFS assumed" and then showing SJF as well earns full marks whichever was intended.
   - With all arrival times zero, `WT = CT − BT` directly, which saves a step.

6. **(খ) CPU Scheduling কী? যে যে কারণে CPU Scheduling করতে হয় সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

   Answer: `CPU Scheduling` হলো সেই পদ্ধতি, যার মাধ্যমে অপারেটিং সিস্টেম ঠিক করে — **ready অবস্থায় থাকা প্রসেসগুলোর মধ্যে কোনটি এখন CPU পাবে**।

   কেন এটি দরকার হয়
   - মাল্টিপ্রোগ্রামিংয়ে একাধিক প্রসেস একসাথে মেমরিতে থাকে, কিন্তু **একটি CPU (বা কোর) একবারে একটিমাত্র নির্দেশ** চালাতে পারে। তাই কাকে দেওয়া হবে সেই সিদ্ধান্ত নেওয়ার একটি নিয়ম লাগে — সেটিই CPU scheduling।

   **যে যে কারণে CPU Scheduling করতে হয়**

   | # | কারণ | ব্যাখ্যা |
   |---|---|---|
   | ১ | **CPU-র ব্যবহার সর্বাধিক করা** | ready প্রসেস থাকতে CPU যেন এক মুহূর্তও অলস না থাকে। বাস্তবে লক্ষ্য ৪০–৯০% ব্যবহার |
   | ২ | **Throughput বাড়ানো** | একক সময়ে যত বেশি সম্ভব প্রসেস শেষ করা |
   | ৩ | **Turnaround time কমানো** | প্রসেস আসা থেকে শেষ হওয়া পর্যন্ত মোট সময় কমানো |
   | ৪ | **Waiting time কমানো** | ready queue-তে বসে থাকার সময় কমানো |
   | ৫ | **Response time কমানো** | ব্যবহারকারী অনুরোধ করার পর **প্রথম সাড়া** পেতে যত সময় লাগে — ইন্টারঅ্যাকটিভ সিস্টেমে এটিই সবচেয়ে গুরুত্বপূর্ণ |
   | ৬ | **ন্যায্যতা (fairness)** | কোনো প্রসেস যেন অনির্দিষ্টকাল বঞ্চিত (starved) না হয় |
   | ৭ | **অগ্রাধিকার রক্ষা** | জরুরি ও রিয়েল-টাইম কাজ যেন সময়মতো CPU পায় |

   কখন শিডিউলিংয়ের সিদ্ধান্ত নিতে হয়
   ```
      ১. Running  ->  Waiting   (প্রসেস I/O চাইল)
      ২. Running  ->  Ready     (সময়খণ্ড শেষ, বা interrupt)
      ৩. Waiting  ->  Ready     (I/O শেষ হলো)
      ৪. Running  ->  Terminated (প্রসেস শেষ হলো)

      ১ ও ৪ নম্বরে CPU এমনিতেই খালি হয়ে যায় - তাই non-preemptive
      শিডিউলিংয়েও সিদ্ধান্ত নিতে হয়।

      ২ ও ৩ নম্বরে CPU জোর করে কেড়ে নিতে হয় - এটিই preemptive।
   ```

   **প্রধান অ্যালগরিদমগুলো**

   | অ্যালগরিদম | ধরন | কীভাবে কাজ করে | দুর্বলতা |
   |---|---|---|---|
   | **FCFS** | Non-preemptive | যে আগে আসে সে আগে পায় | গড় অপেক্ষা বেশি; **convoy effect** |
   | **SJF** | Non-preemptive | সবচেয়ে ছোট burst time আগে | burst time আগে জানতে হয়; **starvation** |
   | **SRTF** | Preemptive | সবচেয়ে কম অবশিষ্ট সময় আগে | জটিল; starvation |
   | **Priority** | দুটোই হতে পারে | সর্বোচ্চ অগ্রাধিকার আগে | কম অগ্রাধিকারের **starvation** |
   | **Round Robin** | Preemptive | প্রত্যেকে পালা করে নির্দিষ্ট quantum পায় | quantum-এর আকারের উপর কর্মক্ষমতা নির্ভরশীল |

   সূত্রগুলো
   ```
      Turnaround Time (TAT) = Completion Time - Arrival Time
      Waiting Time (WT)     = Turnaround Time - Burst Time
      Response Time (RT)    = প্রথমবার CPU পাওয়ার সময় - Arrival Time
   ```

   Points to note
   - লক্ষ্যগুলো পরস্পরবিরোধী — CPU ব্যবহার ১০০% করতে চাইলে response time খারাপ হয়; throughput বাড়াতে ছোট কাজ আগে দিলে বড় কাজ starve করে। তাই **কোনো একটি অ্যালগরিদম সব ক্ষেত্রে সেরা নয়**।
   - **Starvation-এর সমাধান হলো `ageing`** — যে প্রসেস যত বেশিক্ষণ অপেক্ষা করছে, তার অগ্রাধিকার ধীরে ধীরে বাড়িয়ে দেওয়া।

## Windows & System Administration (6)

1. **How to check the IP address in the Windows Command Prompt?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

   Answer: Open Command Prompt (`Win + R`, type `cmd`, press Enter) and run:
   ```
      ipconfig
   ```

   What it shows
   ```
      C:\> ipconfig

      Windows IP Configuration

      Ethernet adapter Ethernet:
         Connection-specific DNS Suffix  . : local
         IPv4 Address. . . . . . . . . . . : 192.168.1.15
         Subnet Mask . . . . . . . . . . . : 255.255.255.0
         Default Gateway . . . . . . . . . : 192.168.1.1
   ```
   - For **every** network adapter it lists the IPv4 and IPv6 address, the subnet mask and the default gateway.

   The useful variations

   | Command | What it does |
   |---|---|
   | `ipconfig` | Basic address information for every adapter |
   | **`ipconfig /all`** | Everything — **MAC address**, DNS servers, DHCP server, lease times |
   | `ipconfig /release` | Give up the current DHCP address |
   | `ipconfig /renew` | Ask the DHCP server for a new address |
   | `ipconfig /flushdns` | Clear the DNS cache — the standard fix when a site resolves to the wrong address |
   | `ipconfig /displaydns` | Show what is currently in the DNS cache |

   Finding the **public** IP address instead
   - `ipconfig` shows the **private** address your router gave you (`192.168.x.x`, `10.x.x.x`). That is not the address the internet sees.
   ```
      C:\> curl ifconfig.me
      103.230.104.22          <- the PUBLIC address, after NAT
   ```

   The equivalent commands elsewhere

   | System | Command |
   |---|---|
   | **Windows** | `ipconfig` |
   | **Linux (modern)** | `ip addr show` or `ip a` |
   | Linux (older) | `ifconfig` |
   | macOS | `ifconfig` or `ipconfig getifaddr en0` |

   Points to note
   - A very common exam trap: **`ipconfig` is Windows, `ifconfig` is Unix.** The two names differ by a single letter and are easy to swap by mistake.
   - `ipconfig /all` is the one to remember, because it is the only form that shows the **MAC (physical) address**.

2. **Assume that an office has three departments and each department has 50 to 70 employees who are using computers with Windows operating systems... (a) What is Active Directory? Do you need an Active Directory for such an office? If yes, briefly explain its use under this circumstance.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 323 (ET: BIBM)]*

   Answer: **Active Directory (AD)** is Microsoft's **directory service** — a central database that stores information about every user, computer, printer and group on a Windows network, and controls who is allowed to access what.

   - It runs on a Windows Server machine called a **domain controller (DC)**, and it uses `LDAP` for lookups and `Kerberos` for authentication.

   **Is Active Directory needed for this office? — Yes.**

   The office has three departments with **150 to 210 employees**. Without AD, every one of those ~200 computers would be an island: each with its own local accounts, its own passwords, and its own settings to configure by hand.

   | Problem without AD | How AD solves it |
   |---|---|
   | An employee needs a separate account on every machine they use | **Single sign-on** — one identity works on every computer in the domain |
   | Resetting a forgotten password means visiting the machine | Reset once, centrally, on the domain controller |
   | Security settings must be configured on ~200 machines individually | **Group Policy** pushes settings to every machine automatically |
   | An employee's files live only on the one PC they used | **Roaming profiles / folder redirection** keep files on the server, so the same files appear on any authorised computer |
   | When someone leaves, their account must be removed from every machine | Disable one account centrally and all access stops at once |
   | Departments need different access rules | **Organisational Units (OUs)** — one per department, each with its own policies |

   How it would be organised here
   ```
      Domain : office.local
         |
         +-- OU : Accounts Department
         |      +-- users, computers, shared folder permissions
         |
         +-- OU : Sales Department
         |      +-- users, computers, its own Group Policy
         |
         +-- OU : IT Department
                +-- users, computers, administrative rights
   ```
   - Each `OU` can be given its own Group Policy — for example, the Accounts department's machines might block USB storage, while the IT department's do not.

   What a user experiences
   ```
      Employee sits at ANY computer in their department
            |
            v
      Logs in with their single domain username and password
            |
            v
      The domain controller authenticates them (Kerberos)
            |
            v
      Their own desktop, documents and mapped drives appear,
      exactly as on the machine they used yesterday
   ```

   Points to note
   - The alternative, a **Workgroup**, is peer-to-peer and has no central control. It is fine for about ten computers; at 200 it becomes unmanageable, which is precisely why this office needs a domain.
   - AD also provides **DNS integration**, **certificate services**, and a central place to publish shared printers and folders — so it is usually the backbone of the whole office network, not just a login system.

3. **Describe the booting process in windows system.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)]*

   Answer: The Windows boot process runs through a fixed sequence, from the moment the power button is pressed to the appearance of the desktop. Nothing of Windows itself is in memory until well into the sequence — everything before that is firmware doing its work.

   ![Block diagram of the boot process showing power on, the CPU executing the BIOS or UEFI firmware, the Power-On Self-Test checking the hardware, the firmware locating the boot device, the bootloader being loaded from disk, and the bootloader loading the operating system kernel into RAM](images/boot-process-gfg.webp)

   *Read it from the top down. Everything above the bootloader step is firmware on the motherboard; only at the last step does the operating system itself begin to run. That is why a machine with a failed hard disk still reaches a BIOS screen. (Diagram: GeeksforGeeks, "Basic Input/Output System (BIOS)".)*

   **The steps in detail**

   | # | Step | What happens |
   |---|---|---|
   | 1 | **Power on** | The PSU stabilises its voltages and sends the **"Power Good"** signal. Until it arrives, the CPU is held in reset |
   | 2 | **CPU starts the firmware** | The CPU jumps to the **reset vector**, a fixed address that points into the BIOS/UEFI chip. This firmware is the first code ever executed |
   | 3 | **POST** | The *Power-On Self-Test* checks CPU, RAM, keyboard, display and storage. A failure gives **beep codes** or an error, and the boot stops |
   | 4 | **Find the boot device** | The firmware reads its settings from **CMOS** and tries each device in the configured boot order |
   | 5 | **Load the bootloader** | On a BIOS/MBR system, sector 0 (the **MBR**) is read into RAM. On a UEFI/GPT system, the firmware reads the **EFI System Partition** directly |
   | 6 | **Windows Boot Manager** (`bootmgr`) | It reads the **BCD** (Boot Configuration Data) store and shows the boot menu if more than one OS is installed |
   | 7 | **`winload.exe`** | The Windows OS loader loads the kernel, **`ntoskrnl.exe`**, and the hardware abstraction layer `hal.dll` into RAM |
   | 8 | **Kernel initialisation** | The kernel starts, loads the boot-start **device drivers**, and initialises the Executive subsystems |
   | 9 | **Session Manager** (`smss.exe`) | Creates the paging file, initialises the registry, and starts the Windows subsystem |
   | 10 | **`winlogon.exe`** | The logon screen appears; `lsass.exe` authenticates the user |
   | 11 | **Desktop loads** | `userinit.exe` runs, the shell `explorer.exe` starts, startup programs launch |

   Compressed into one line
   ```
      Power -> POST -> BIOS/UEFI -> Boot Manager -> winload.exe
            -> ntoskrnl.exe (kernel) -> smss.exe -> winlogon.exe
            -> explorer.exe (desktop)
   ```

   **BIOS versus UEFI boot**

   | Point | BIOS (legacy) | UEFI |
   |---|---|---|
   | Partition scheme | **MBR** | **GPT** |
   | Disk size limit | 2 TB | Far beyond 2 TB |
   | Where the loader lives | Sector 0 of the disk | The **EFI System Partition** |
   | Speed | Slower | **Faster** |
   | Security | None | **Secure Boot** — refuses unsigned bootloaders |

   Points to note
   - The order **POST → bootloader → kernel → login** is the part examiners actually test. Learn that chain first, and fill in the file names afterwards.
   - A boot that stops **before** the Windows logo is a firmware or hardware problem; one that stops **after** it is a driver or operating-system problem. Knowing where the handover happens is how the fault is located.

4. **১৯. বর্তমানে উইন্ডোজ অপারেটিং সিস্টেম এর কত তম ভার্সন বাজারজাত করা হয়েছে?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

   Answer: বর্তমানে বাজারজাত করা উইন্ডোজের সর্বশেষ প্রধান সংস্করণ **Windows 11** (২০২১ সালে প্রকাশিত)।

   প্রধান সংস্করণগুলোর ধারাবাহিকতা

   | সংস্করণ | সাল |
   |---|---|
   | Windows 95 | ১৯৯৫ |
   | Windows 98 | ১৯৯৮ |
   | Windows XP | ২০০১ |
   | Windows Vista | ২০০৭ |
   | Windows 7 | ২০০৯ |
   | Windows 8 / 8.1 | ২০১২ / ২০১৩ |
   | Windows 10 | ২০১৫ |
   | **Windows 11** | **২০২১** |

   **"Windows 9" নেই কেন**
   - Microsoft Windows 8.1-এর পর সরাসরি **Windows 10** নামকরণ করে; Windows 9 নামে কোনো সংস্করণ কখনো প্রকাশিত হয়নি।
   - প্রচলিত ব্যাখ্যা — বহু পুরোনো সফটওয়্যার সংস্করণ যাচাই করত `if version.startsWith("Windows 9")` দিয়ে, যা Windows 95 ও 98-কে বোঝাত। "Windows 9" নাম দিলে সেই সব প্রোগ্রাম ভুল করত। তবে Microsoft আনুষ্ঠানিকভাবে কারণটি কখনো নিশ্চিত করেনি।

   Windows 11-এর উল্লেখযোগ্য দিক
   - কেন্দ্রস্থ করা Start মেনু ও টাস্কবার, গোলাকার কোণের নতুন নকশা।
   - **TPM 2.0** ও **Secure Boot** বাধ্যতামূলক — এ কারণেই বহু পুরোনো কম্পিউটারে এটি ইনস্টল করা যায় না।
   - Snap Layouts, Android অ্যাপ সমর্থন, এবং Copilot (AI সহকারী)।

   Points to note
   - *(এটি একটি সময়-নির্ভর প্রশ্ন। উত্তর দেওয়ার সময় সালসহ লিখুন — যেমন "Windows 11 (২০২১)" — তাহলে পরে নতুন সংস্করণ এলেও উত্তরটি স্পষ্ট থাকে।)*
   - সার্ভারের জন্য আলাদা ধারা আছে — **Windows Server 2016, 2019, 2022** — এগুলো ডেস্কটপ সংস্করণের সাথে গুলিয়ে ফেলবেন না।

5. **What is main difference between Domain and Workgroup?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*

   Answer: A `Workgroup` is a **peer-to-peer** arrangement where every computer manages itself. A `Domain` is a **client-server** arrangement where a central server — the **domain controller** running **Active Directory** — manages all of them.

   | Point | Workgroup | Domain |
   |---|---|---|
   | **Management** | **Decentralised** — each computer keeps its own accounts | **Centralised** — a domain controller holds all accounts |
   | **Model** | Peer-to-peer | Client-server |
   | **Scale** | Small — practical up to about 10–20 computers | Large — hundreds or thousands |
   | **Login** | A separate account is needed on **every** computer | **Single sign-on** works on every computer in the domain |
   | **Security policy** | Set by hand, machine by machine | Set **once** centrally and pushed by **Group Policy** |
   | **Server required?** | **No** | **Yes** — Windows Server with Active Directory |
   | **Administrator** | Each user administers their own machine | A central administrator controls everything |
   | **Location** | All machines must be on the same local network | Machines can be anywhere, including across sites |
   | **Password changes** | Must be changed on each machine separately | Changed once, applies everywhere |
   | **Typical use** | Home or a very small office | Company, bank, university, government office |

   The structural difference
   ```
      WORKGROUP (peer-to-peer)

         PC1 <----> PC2 <----> PC3 <----> PC4
         each holds its own user accounts
         no machine is in charge

      DOMAIN (client-server)

                  +------------------------+
                  |  DOMAIN CONTROLLER     |
                  |  (Active Directory)    |
                  |  all accounts, all     |
                  |  policies live here    |
                  +------------------------+
                    /       |       |     \
                 PC1      PC2     PC3    PC4
                 every machine authenticates here
   ```

   Why the difference matters in practice
   ```
      An office of 200 computers using a WORKGROUP:
         - 200 machines x each user needing an account
         - a password reset means walking to the machine
         - a security setting must be applied 200 times
         - an employee leaving means cleaning 200 machines

      The same office as a DOMAIN:
         - one account per employee, works everywhere
         - reset once, centrally
         - one Group Policy reaches all 200 machines
         - disable one account and all access stops
   ```

   Points to note
   - The practical rule of thumb: **under about 10 computers, a workgroup is fine; above that, a domain pays for itself.** The cost of a domain is a Windows Server licence and an administrator; the cost of a workgroup is repeated manual work that grows with every machine.
   - A third option exists on modern Windows — **Azure AD / Microsoft Entra ID**, which gives domain-style central management from the cloud without an on-site server.

6. **What is Active Directory? Mention its major components and explain its working process in a bank.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `Active Directory (AD)` is a centralized directory service developed by Microsoft for Windows networks. It acts like a secure digital phonebook and security guard that stores information about users, computers, printers, and groups, and controls who can log in and what resources they can access.

   ```
   Forest (bank.local)
     +-- Domain (dhaka.bank.local)
           +-- Domain Controller (NTDS.DIT + Kerberos)
           +-- Organizational Units (OUs)
                 |-- Branch-Staff (Users, Teller PCs)
                 +-- IT-Admins    (Admins, Servers)
   ```

   Major Components of Active Directory
   - **Domain Controller (DC):** The main server running AD that stores the directory database (`NTDS.DIT`), checks user logins, and enforces security rules.
   - **Objects:** Individual items inside AD, such as employee accounts, teller PCs, ATM servers, and printers.
   - **Organizational Units (OUs):** Folders inside a domain used to group objects (e.g., `Branch-Staff`, `IT-Admins`) so policies can be applied cleanly.
   - **Domain, Tree, and Forest:** A `Domain` is a group of objects sharing one security boundary; a `Tree` is connected domains sharing a name; a `Forest` is the top-level container holding one or more trees.
   - **Group Policy Object (GPO):** Rules pushed automatically to users and computers (e.g., password complexity, screen lock time, USB port blocking).

   How Active Directory Works in a Bank
   - **1. Centralized Login (Authentication):** When a bank teller turns on a PC and enters their username and password, the PC uses `DNS` to find the nearest `Domain Controller` and verifies the login using the `Kerberos` protocol (issuing a secure ticket instead of sending raw passwords repeatedly).
   - **2. Role-Based Access (Authorization):** Once logged in, AD checks the employee's security group—so a teller can open teller software, while only IT admins can access server rooms or core database tools.
   - **3. Policy Enforcement & Branch Replication:** GPOs automatically lock idle screens and block unauthorized USB drives across all branches. Changes made on the head-office DC (like disabling an employee's account when they resign) replicate automatically to branch DCs (often `Read-Only Domain Controllers` for branch security).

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

   Answer: `Race condition` হলো এমন একটি পরিস্থিতি, যেখানে দুই বা ততোধিক প্রসেস বা থ্রেড **একই শেয়ার্ড তথ্যে একসাথে হাত দেয়**, এবং শেষ ফলাফল নির্ভর করে তাদের নির্দেশগুলো ঠিক **কোন ক্রমে চলল** তার উপর — যা আগে থেকে বলা যায় না।

   নামটি কেন "race"
   - দুটি প্রসেস যেন একটি দৌড় প্রতিযোগিতায় নেমেছে। কে আগে পৌঁছাবে তা অনিশ্চিত, আর ফলাফল সেই অনিশ্চিত ক্রমের উপরই নির্ভর করে। **একই প্রোগ্রাম একই ইনপুটে কখনো সঠিক, কখনো ভুল ফল দেয়** — এ কারণেই এই ত্রুটি ধরা সবচেয়ে কঠিন।

   **ক্লাসিক উদাহরণ**
   ```
      শেয়ার্ড চলক :  count = 5
      দুটি প্রসেস P1 ও P2 দুজনেই চালায় :  count = count + 1

      সঠিক ফল হওয়া উচিত : 7

      কিন্তু "count = count + 1" আসলে তিনটি ধাপ :
            ১. রেজিস্টারে count পড়ো
            ২. রেজিস্টারে ১ যোগ করো
            ৩. রেজিস্টার থেকে count-এ লেখো
   ```

   যা আসলে ঘটতে পারে
   ```
      সময়   P1                        P2                  count
      ----  ------------------------  ------------------  -----
       t1   পড়ল count (= 5)                                 5
       t2                             পড়ল count (= 5)       5
       t3   হিসাব করল 5 + 1 = 6                              5
       t4                             হিসাব করল 5 + 1 = 6    5
       t5   লিখল 6                                           6
       t6                             লিখল 6                 6

      চূড়ান্ত ফল : 6   (হওয়া উচিত ছিল 7)
      একটি increment সম্পূর্ণ হারিয়ে গেল - LOST UPDATE
   ```

   বাস্তব উদাহরণ — ব্যাংক হিসাব
   ```
      হিসাবে আছে ১০,০০০ টাকা।
      স্বামী ATM থেকে ৫,০০০ তুলছেন, স্ত্রী একই সময়ে ৫,০০০ তুলছেন।

      দুটি লেনদেনই ব্যালেন্স পড়ল ১০,০০০
      দুটিই হিসাব করল ১০,০০০ - ৫,০০০ = ৫,০০০
      দুটিই লিখল ৫,০০০

      ব্যাংক ১০,০০০ টাকা দিল, কিন্তু হিসাব দেখাচ্ছে ৫,০০০ কাটা হয়েছে।
   ```

   **সমাধান — Critical Section ও Mutual Exclusion**
   - যে কোড অংশটি শেয়ার্ড তথ্য স্পর্শ করে তাকে বলা হয় **critical section**। নিয়ম একটাই — **একবারে একটিমাত্র প্রসেস সেখানে ঢুকতে পারবে**।
   ```
                 entry section      <- অনুমতি চাও (lock)
                 -----------------
                 CRITICAL SECTION   <- শেয়ার্ড তথ্যে কাজ
                 -----------------
                 exit section       <- অনুমতি ছাড়ো (unlock)
                 remainder section
   ```

   | সমাধান | কীভাবে কাজ করে |
   |---|---|
   | **Mutex / Lock** | একটিমাত্র চাবি। যে পাবে সে ঢুকবে, বাকিরা অপেক্ষা করবে |
   | **Semaphore** | একটি গণনাকারী; `wait()` ও `signal()` দিয়ে প্রবেশ নিয়ন্ত্রণ |
   | **Monitor** | উচ্চস্তরের গঠন, যেখানে mutual exclusion স্বয়ংক্রিয়ভাবে নিশ্চিত হয় |
   | **Atomic operation** | হার্ডওয়্যারের `test-and-set` বা `compare-and-swap` — পুরো কাজটি একটিমাত্র অবিভাজ্য ধাপে হয় |

   সঠিক সমাধানের তিনটি শর্ত
   ```
      ১. Mutual Exclusion  : একবারে একজনই critical section-এ
      ২. Progress          : কেউ ভেতরে না থাকলে অপেক্ষমাণদের মধ্য থেকে
                             একজন অবশ্যই ঢুকতে পারবে
      ৩. Bounded Waiting   : কাউকে অনির্দিষ্টকাল অপেক্ষা করানো যাবে না
   ```

   Points to note
   - Race condition-এর সবচেয়ে বিপজ্জনক দিক হলো এটি **মাঝে মাঝে ঘটে**। পরীক্ষায় হাজারবার চালিয়ে ধরা না-ও পড়তে পারে, কিন্তু উৎপাদনে ভারী লোডে ঘটে যায়।
   - অতিরিক্ত lock ব্যবহার করলে আবার **deadlock**-এর ঝুঁকি তৈরি হয়। তাই নিয়ম — **যতটুকু দরকার ততটুকুই lock করুন, এবং সব জায়গায় একই ক্রমে lock নিন**।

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

   Answer: According to **Coffman (1971)**, a deadlock can occur **if and only if all four** of the following conditions hold **simultaneously**.

   | # | Condition | Meaning | Everyday example |
   |---|---|---|---|
   | 1 | **Mutual Exclusion** | At least one resource is held in a non-sharable mode — only one process may use it at a time | A printer cannot print two documents at once |
   | 2 | **Hold and Wait** | A process is holding at least one resource while waiting to acquire others held by different processes | P1 holds the printer and waits for the scanner |
   | 3 | **No Preemption** | A resource cannot be forcibly taken from a process; it is released only voluntarily by the holder | The OS cannot snatch the printer back mid-page |
   | 4 | **Circular Wait** | A closed chain of processes exists: P0 waits on P1, P1 on P2, …, Pn on P0 | P1 → P2 → P1 |

   All four shown together in one scenario
   ```
      P1 holds the PRINTER and wants the SCANNER
      P2 holds the SCANNER and wants the PRINTER

      1 ✓ neither device is sharable
      2 ✓ each holds one while waiting for the other
      3 ✓ the OS cannot take either back
      4 ✓ P1 -> P2 -> P1

      All four at once  ->  DEADLOCK
   ```

   The rule that follows
   ```
      All four present  ->  deadlock is POSSIBLE
      Any one missing   ->  deadlock is IMPOSSIBLE
   ```
   This is the entire basis of **deadlock prevention** — design the system so that one of the four can never occur.

   Which one is actually removed in practice

   | Condition | How it could be broken | Realistic? |
   |---|---|---|
   | Mutual exclusion | Make resources sharable; use **spooling** for printers | **Usually not** |
   | Hold and wait | Demand all resources at once, before starting | Possible but wasteful; can starve a process |
   | No preemption | Make a blocked process release everything and retry | Works for CPU and memory, not for a printer mid-page |
   | **Circular wait** | Number the resources; require requests in **increasing order** | **Yes — this is what real systems use** |

   Points to note
   - Memory aid: **M-H-N-C** — Mutual exclusion, Hold and wait, No preemption, Circular wait.
   - "Always acquire your locks in the same global order" is exactly this rule applied to real multithreaded programming, and it is the single most effective deadlock cure a programmer has.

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
