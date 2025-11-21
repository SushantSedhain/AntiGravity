export const config = {
    profile: {
        name: "Sushant Sedhain",
        role: "Junior System Administrator / Cloud Engineer",
        bio: "IT professional with 6 months of hands-on experience in cloud infrastructure and virtualization. Proven ability to manage VMware environments, configure network security, and monitor system health. Passionate about Linux ecosystems and server optimization.",
        social: {
            github: "https://github.com/SushantSedhain",

            linkedin: "https://www.linkedin.com/in/sushant-sedhain-5961a62bb",
            email: "mailto:sssushant1023@gmail.com"
        }
    },
    skills: [
        {
            category: "Virtualization",
            items: ["VMware ESXi", "vCenter", "VM Deployment (Windows & Linux)"]
        },
        {
            category: "Network Security",
            items: ["Checkpoint Firewalls (Rule writing & Management)"]
        },
        {
            category: "Operating Systems",
            items: ["Linux (CLI/Admin)", "Windows Server"]
        },
        {
            category: "Monitoring",
            items: ["Zabbix", "Grafana"]
        },
        {
            category: "Networking",
            items: ["TCP/IP", "DNS", "DHCP", "Network Protocols"]
        }
    ],
    experience: [
        {
            id: 1,
            company: "CloudHimalaya",
            role: "Junior Cloud Engineer / System Support",
            duration: "6 Months",
            description: [
                "Deployed and managed virtual machines (VMs) using VMware ESXi and vCenter environments.",
                "Configured and maintained Checkpoint Firewall rules to ensure network security and traffic control.",
                "Administered both Linux and Windows based servers.",
                "Implemented system monitoring dashboards using Zabbix and Grafana to track server performance and uptime."
            ]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Cloud Infrastructure Automation",
            description: "Automated VM deployment and configuration using VMware vCenter APIs and PowerShell scripts, reducing deployment time by 60%.",
            tech: ["VMware", "PowerShell", "Python", "vCenter API"],
            link: "https://github.com/SushantSedhain"
        },
        {
            id: 2,
            title: "Network Security Dashboard",
            description: "Built a comprehensive monitoring dashboard for Checkpoint Firewall logs and network traffic analysis using Grafana and custom parsers.",
            tech: ["Grafana", "Zabbix", "Checkpoint", "Linux"],
            link: "https://github.com/SushantSedhain"
        },
        {
            id: 3,
            title: "Server Monitoring System",
            description: "Implemented end-to-end server monitoring solution with Zabbix and Grafana, tracking 50+ metrics across multiple Linux and Windows servers.",
            tech: ["Zabbix", "Grafana", "Linux", "Bash"],
            link: "https://github.com/SushantSedhain"
        },
        {
            id: 4,
            title: "Firewall Rule Management Tool",
            description: "Developed a CLI tool for managing and auditing Checkpoint Firewall rules, improving security compliance and reducing configuration errors.",
            tech: ["Python", "Checkpoint API", "Linux", "Security"],
            link: "https://github.com/SushantSedhain"
        }
    ]
};
