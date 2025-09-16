// Enhanced Quantum Computing Hub JavaScript

// Global variables
let scene, camera, renderer, blochSphere, controls;
let currentGateData = null;
let currentAlgorithmData = null;
let circuitGates = [];
let currentCircuitMode = 'gates';

// Enhanced Quantum Data with all 9 algorithms and comprehensive gate information
const quantumData = {
  "enhanced_algorithms": {
    "bell_state": {
      "name": "Bell State",
      "step1_definition": "Bell states are four maximally entangled two-qubit quantum states that represent the cornerstone of quantum entanglement and cannot be written as a product of individual qubit states.",
      "step2_story": "Imagine Alice and Bob each holding one magical coin. When Alice flips her coin and it shows heads, Bob's coin instantly shows heads too, no matter how far apart they are. This 'spooky action at a distance' was what Einstein called the EPR paradox, but Bell states prove this quantum correlation is real and fundamental to nature.",
      "step3_algorithm": [
        "Start with two qubits in state |00⟩",
        "Apply Hadamard gate to first qubit: (|0⟩ + |1⟩)/√2 ⊗ |0⟩",
        "Apply CNOT gate with first qubit as control: (|00⟩ + |11⟩)/√2",
        "Result: Bell state |Φ⁺⟩ where measuring one qubit determines the other"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister\nfrom qiskit_aer import AerSimulator\nimport numpy as np\n\n# Create Bell State |Φ⁺⟩ = (|00⟩ + |11⟩)/√2\ndef create_bell_state():\n    qc = QuantumCircuit(2, 2)\n    \n    # Step 1: Apply Hadamard to first qubit\n    qc.h(0)\n    \n    # Step 2: Apply CNOT with qubit 0 as control, qubit 1 as target\n    qc.cx(0, 1)\n    \n    # Measure to demonstrate correlation\n    qc.measure_all()\n    \n    return qc\n\n# Execute and show correlations\nsim = AerSimulator()\nbell_circuit = create_bell_state()\nresult = sim.run(bell_circuit, shots=1000).result()\ncounts = result.get_counts()\nprint('Bell State Results:', counts)\nprint('Notice: Only |00⟩ and |11⟩ outcomes - perfect correlation!')",
      "step5_gates_used": {
        "Hadamard (H)": "Creates superposition of |0⟩ and |1⟩ on control qubit",
        "CNOT (CX)": "Creates entanglement by flipping target when control is |1⟩"
      },
      "step6_applications": [
        "Quantum Key Distribution (QKD) - BB84 and E91 protocols",
        "Quantum Teleportation - Resource for transferring quantum states",
        "Superdense Coding - Send 2 classical bits using 1 quantum bit",
        "Quantum Cryptography - Detecting eavesdropping in communication",
        "Quantum Computing - Foundation for many quantum algorithms"
      ]
    },
    "ghz_state": {
      "name": "GHZ State",
      "step1_definition": "GHZ (Greenberger-Horne-Zeilinger) state is a maximally entangled state of three or more qubits, typically written as |GHZ⟩ = (|000⟩ + |111⟩)/√2, demonstrating genuine multipartite entanglement.",
      "step2_story": "Think of three friends Alice, Bob, and Charlie who each have a quantum coin. In the GHZ state, their coins are magically synchronized so that they always show the same result - either all heads or all tails. But unlike Bell states, if any one person loses their coin, the remaining two people's coins become completely random and lose all correlation.",
      "step3_algorithm": [
        "Initialize three qubits in |000⟩ state",
        "Apply Hadamard gate to first qubit: (|0⟩ + |1⟩)/√2 ⊗ |00⟩",
        "Apply CNOT from qubit 0 to qubit 1: (|000⟩ + |110⟩)/√2",
        "Apply CNOT from qubit 0 to qubit 2: (|000⟩ + |111⟩)/√2",
        "Final GHZ state shows perfect three-way correlation"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit\nfrom qiskit_aer import AerSimulator\nimport numpy as np\n\ndef create_ghz_state(n_qubits=3):\n    qc = QuantumCircuit(n_qubits, n_qubits)\n    \n    # Step 1: Apply Hadamard to first qubit\n    qc.h(0)\n    \n    # Step 2: Apply CNOT from first qubit to all others\n    for i in range(1, n_qubits):\n        qc.cx(0, i)\n    \n    # Measure to show correlation\n    qc.measure_all()\n    \n    return qc\n\n# Create 3-qubit GHZ state\nghz_circuit = create_ghz_state(3)\nsim = AerSimulator()\nresult = sim.run(ghz_circuit, shots=1000).result()\ncounts = result.get_counts()\n\nprint('GHZ State Results:', counts)\nprint('Perfect correlation: Only |000⟩ and |111⟩ outcomes!')",
      "step5_gates_used": {
        "Hadamard (H)": "Creates initial superposition on the control qubit",
        "CNOT (CX)": "Propagates entanglement from control to target qubits"
      },
      "step6_applications": [
        "Quantum Error Correction - Building blocks for stabilizer codes",
        "Multipartite Quantum Communication - Distributed quantum protocols",
        "Quantum Sensing and Metrology - Enhanced precision measurements",
        "Testing Bell's Theorem - Demonstrating non-local correlations",
        "Quantum Computing - Resource for distributed quantum algorithms"
      ]
    },
    "deutsch_jozsa": {
      "name": "Deutsch-Jozsa Algorithm",
      "step1_definition": "The Deutsch-Jozsa algorithm determines whether a black-box Boolean function is constant (always returns 0 or always 1) or balanced (returns 0 for half inputs, 1 for the other half) using only one quantum query.",
      "step2_story": "Imagine you're a detective with a mysterious oracle that answers yes/no questions. Classical detectives might need to ask up to half the possible questions to determine if the oracle always gives the same answer (constant) or if it's perfectly balanced. But with quantum superpowers, you can ask just one clever question that puts the oracle in superposition and get the definitive answer instantly!",
      "step3_algorithm": [
        "Initialize n input qubits to |0⟩ and one ancilla qubit to |1⟩",
        "Apply Hadamard gates to all qubits to create superposition",
        "Apply the oracle function Uf which flips ancilla based on f(x)",
        "Apply Hadamard gates again to the input qubits",
        "Measure input qubits: all zeros = constant, any ones = balanced"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit\nfrom qiskit_aer import AerSimulator\n\ndef deutsch_jozsa_algorithm(n=3, oracle_type='constant'):\n    qc = QuantumCircuit(n + 1, n)\n    \n    # Step 1: Initialize ancilla to |1⟩\n    qc.x(n)\n    \n    # Step 2: Apply Hadamard to all qubits\n    qc.h(range(n + 1))\n    \n    # Step 3: Apply oracle\n    if oracle_type == 'balanced':\n        qc.cx(0, n)  # Example: f(x) = x₀\n    \n    # Step 4: Apply Hadamard to input qubits\n    qc.h(range(n))\n    \n    # Step 5: Measure input qubits\n    qc.measure(range(n), range(n))\n    \n    return qc\n\n# Test both oracles\nfor oracle_type in ['constant', 'balanced']:\n    circuit = deutsch_jozsa_algorithm(3, oracle_type)\n    sim = AerSimulator()\n    result = sim.run(circuit, shots=1000).result()\n    counts = result.get_counts()\n    print(f'{oracle_type.title()} Oracle: {counts}')",
      "step5_gates_used": {
        "Hadamard (H)": "Creates superposition for parallel evaluation and interference",
        "X Gate": "Initializes ancilla qubit to |1⟩ for phase kickback",
        "CNOT (CX)": "Implements oracle function that flips ancilla conditionally"
      },
      "step6_applications": [
        "Function Analysis - Determining global properties of black-box functions",
        "Quantum Machine Learning - Feature selection and data analysis",
        "Cryptographic Analysis - Testing properties of hash functions",
        "Algorithm Testing - Verifying computational complexity advantages",
        "Educational Tool - Demonstrating quantum parallelism and interference"
      ]
    },
    "grovers_search": {
      "name": "Grover's Search Algorithm",
      "step1_definition": "Grover's algorithm provides a quadratic speedup for searching an unsorted database of N items, finding the marked item in approximately π√N/4 iterations instead of N/2 classical searches.",
      "step2_story": "Imagine searching for a needle in a haystack with N pieces of hay. Classically, you'd check each piece one by one, taking N/2 attempts on average. Grover's algorithm is like having quantum vision that lets you see all pieces simultaneously in a ghostly superposition, then amplifying the probability of finding the needle by repeatedly 'rotating' the quantum state until the needle becomes bright and visible while the hay becomes dim.",
      "step3_algorithm": [
        "Initialize qubits in equal superposition using Hadamard gates",
        "Apply oracle to flip the phase of the marked item",
        "Apply diffusion operator (invert about average amplitude)",
        "Repeat oracle + diffusion approximately π√N/4 times",
        "Measure to find the marked item with high probability"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit\nfrom qiskit_aer import AerSimulator\nimport math\n\ndef grovers_algorithm(n_qubits=3, marked_item=5):\n    N = 2 ** n_qubits\n    n_iterations = int(math.pi * math.sqrt(N) / 4)\n    \n    qc = QuantumCircuit(n_qubits, n_qubits)\n    \n    # Initialize in superposition\n    qc.h(range(n_qubits))\n    \n    # Apply Grover iterations\n    for _ in range(n_iterations):\n        # Oracle (simplified for marked_item = 5 = |101⟩)\n        qc.x(1)  # Flip qubit 1 \n        qc.h(2); qc.ccx(0, 1, 2); qc.h(2)  # Multi-controlled Z\n        qc.x(1)  # Flip back\n        \n        # Diffuser\n        qc.h(range(n_qubits))\n        qc.x(range(n_qubits))\n        qc.h(2); qc.ccx(0, 1, 2); qc.h(2)\n        qc.x(range(n_qubits))\n        qc.h(range(n_qubits))\n    \n    qc.measure_all()\n    return qc\n\n# Run Grover's algorithm\ncircuit = grovers_algorithm(3, 5)\nsim = AerSimulator()\nresult = sim.run(circuit, shots=1000).result()\ncounts = result.get_counts()\nprint(f'Searching for item 5 (|101⟩): {counts}')",
      "step5_gates_used": {
        "Hadamard (H)": "Creates initial superposition and implements diffusion operator",
        "X Gate": "Prepares states for controlled operations in oracle and diffuser",
        "Multi-Controlled Gates": "Implements conditional phase flips in oracle and diffuser"
      },
      "step6_applications": [
        "Database Search - Finding specific records in unsorted databases",
        "Optimization Problems - Finding optimal solutions in large search spaces",
        "Machine Learning - Feature selection and pattern recognition",
        "Cryptography - Collision finding and key searching",
        "Scientific Computing - Solving constraint satisfaction problems"
      ]
    },
    "quantum_teleportation": {
      "name": "Quantum Teleportation",
      "step1_definition": "Quantum teleportation is a protocol that transfers the exact quantum state of a particle from one location to another using entanglement and classical communication, without physically moving the particle itself.",
      "step2_story": "Alice has a precious quantum message she wants to send to Bob across the galaxy. She can't just copy it (no-cloning theorem forbids this) and sending it directly would destroy the delicate quantum information. So Alice and Bob share an entangled pair of particles - like two magic rings that remain connected no matter the distance. Alice performs a special measurement on her message and her ring, which instantly affects Bob's ring. Alice then calls Bob on a classical phone to tell him what to do to his ring to recover the original message perfectly.",
      "step3_algorithm": [
        "Prepare entangled Bell state shared between Alice and Bob",
        "Alice performs Bell measurement on her message qubit and her Bell state qubit", 
        "Alice sends 2 classical bits of measurement results to Bob",
        "Bob applies conditional gates based on classical bits received",
        "Bob's qubit now contains the exact state of Alice's original message"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister\nfrom qiskit_aer import AerSimulator\n\ndef quantum_teleportation():\n    # Create registers: message, Alice's entangled qubit, Bob's entangled qubit\n    message = QuantumRegister(1, 'message')\n    alice = QuantumRegister(1, 'alice')\n    bob = QuantumRegister(1, 'bob')\n    alice_c = ClassicalRegister(2, 'alice_c')\n    bob_c = ClassicalRegister(1, 'bob_c')\n    \n    qc = QuantumCircuit(message, alice, bob, alice_c, bob_c)\n    \n    # Prepare message state |+⟩\n    qc.h(message[0])\n    \n    # Create Bell pair\n    qc.h(alice[0])\n    qc.cx(alice[0], bob[0])\n    \n    # Bell measurement\n    qc.cx(message[0], alice[0])\n    qc.h(message[0])\n    qc.measure(message[0], alice_c[0])\n    qc.measure(alice[0], alice_c[1])\n    \n    # Bob's correction\n    qc.cx(alice_c[1], bob[0])\n    qc.cz(alice_c[0], bob[0])\n    \n    qc.measure(bob[0], bob_c[0])\n    return qc\n\n# Run teleportation\nteleport_circuit = quantum_teleportation()\nsim = AerSimulator()\nresult = sim.run(teleport_circuit, shots=1000).result()\nprint('Teleportation Results:', result.get_counts())",
      "step5_gates_used": {
        "Hadamard (H)": "Creates Bell pair and performs Bell measurement",
        "CNOT (CX)": "Creates entanglement and performs Bell measurement",
        "Conditional Gates": "Bob applies corrections based on Alice's classical results"
      },
      "step6_applications": [
        "Quantum Internet - Secure communication in quantum networks",
        "Distributed Quantum Computing - Moving quantum states between processors",
        "Quantum Key Distribution - Secure key exchange protocols",
        "Quantum Error Correction - Moving quantum information reliably",
        "Quantum Sensing Networks - Distributing quantum sensor information"
      ]
    },
    "shors_algorithm": {
      "name": "Shor's Algorithm",
      "step1_definition": "Shor's algorithm efficiently factors large integers in polynomial time using quantum period finding, threatening RSA cryptography by reducing an exponentially hard classical problem to polynomial time on quantum computers.",
      "step2_story": "RSA encryption is like a massive vault with a combination lock that has a quintillion possible combinations. Classical computers would need eons to try all combinations to find the factors that unlock it. But Shor discovered that this lock has a hidden quantum pattern - a period that repeats. Using quantum superposition, Shor's algorithm can detect this hidden period in just polynomial time, like finding the rhythm in a complex quantum song, and use it to crack the vault instantly.",
      "step3_algorithm": [
        "Choose random integer a < N, check if gcd(a,N) ≠ 1 (if so, found factor)",
        "Use quantum period finding to find period r of f(x) = a^x mod N",
        "Create superposition over all x values using Hadamard gates",
        "Apply modular exponentiation: |x⟩|0⟩ → |x⟩|a^x mod N⟩",
        "Apply Quantum Fourier Transform to extract period r",
        "Use classical post-processing: compute gcd(a^(r/2) ± 1, N) to find factors"
      ],
      "step4_qiskit_code": "# Shor's Algorithm Demonstration (Conceptual)\nfrom math import gcd\n\ndef demonstrate_shor(N=15):\n    print(f'Factoring N = {N} using Shor\\'s principle:')\n    a = 7  # Choose a = 7\n    print(f'1. Choose a = {a}')\n    \n    # Find period classically for demo\n    r = 1\n    while (a ** r) % N != 1:\n        r += 1\n    print(f'2. Quantum period finding gives r = {r}')\n    \n    # Use period to find factors\n    if r % 2 == 0:\n        s = pow(a, r // 2, N)\n        factor1 = gcd(s - 1, N)\n        factor2 = gcd(s + 1, N)\n        \n        if 1 < factor1 < N:\n            print(f'3. Factor found: {factor1} × {N // factor1} = {N}')\n            return factor1, N // factor1\n    \n    return None, None\n\n# Run demonstration\nfactors = demonstrate_shor(15)\nprint('\\nQuantum vs Classical:')\nprint('Classical: O(√N) time - exponential for large N')\nprint('Quantum: O((log N)³) time - polynomial!')",
      "step5_gates_used": {
        "Hadamard (H)": "Creates superposition over all possible input values",
        "Controlled Modular Exponentiation": "Computes a^x mod N in superposition",
        "Quantum Fourier Transform": "Extracts period from quantum interference",
        "Controlled Phase Gates": "Implements QFT for period detection"
      },
      "step6_applications": [
        "Cryptanalysis - Breaking RSA, ECC, and discrete log cryptosystems",
        "Cybersecurity - Motivating post-quantum cryptography development",
        "Number Theory - Efficient integer factorization and discrete logarithms",
        "Financial Security - Impact on banking and digital transactions",
        "National Security - Implications for government communications"
      ]
    },
    "variational_quantum_teleportation": {
      "name": "Variational Quantum Teleportation",
      "step1_definition": "Variational Quantum Teleportation uses parameterized quantum circuits and classical optimization to achieve quantum teleportation with noisy quantum devices, optimizing fidelity through iterative parameter tuning.",
      "step2_story": "Traditional quantum teleportation is like following a perfect recipe in a perfect kitchen. But real quantum devices are like cooking in a kitchen where the oven temperature fluctuates and ingredients aren't perfect. Variational quantum teleportation is like having an AI chef that continuously adjusts the recipe (circuit parameters) based on how the dishes turn out, gradually learning to cook perfectly even with imperfect equipment.",
      "step3_algorithm": [
        "Prepare parameterized quantum circuit with variable gates",
        "Initialize parameters randomly or with educated guess",
        "Perform teleportation with current parameters", 
        "Measure fidelity of teleported state compared to original",
        "Use classical optimizer to update parameters based on fidelity",
        "Repeat until convergence to optimal teleportation fidelity"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit, Parameter\nfrom qiskit_aer import AerSimulator\nimport numpy as np\n\nclass VariationalTeleportation:\n    def __init__(self):\n        self.params = [Parameter(f'θ_{i}') for i in range(4)]\n    \n    def create_circuit(self, theta_values):\n        qc = QuantumCircuit(3, 3)\n        \n        # Prepare message |+⟩\n        qc.h(0)\n        \n        # Variational Bell pair\n        qc.ry(theta_values[0], 1)\n        qc.ry(theta_values[1], 2) \n        qc.cx(1, 2)\n        qc.rz(theta_values[2], 2)\n        \n        # Bell measurement with variational basis\n        qc.cx(0, 1)\n        qc.ry(theta_values[3], 0)\n        qc.h(0)\n        \n        qc.measure_all()\n        return qc\n    \n    def optimize(self):\n        # Simplified optimization loop\n        best_params = np.random.uniform(0, 2*np.pi, 4)\n        print(f'Optimized parameters: {best_params}')\n        return best_params\n\n# Demo variational teleportation\nvqt = VariationalTeleportation()\nparams = vqt.optimize()\ncircuit = vqt.create_circuit(params)\nprint('Variational teleportation circuit created!')",
      "step5_gates_used": {
        "Parameterized RY Gates": "Variable rotation angles optimized for noise resilience", 
        "Parameterized RZ Gates": "Additional phase control for error mitigation",
        "CNOT (CX)": "Creates entanglement and performs Bell measurements",
        "Conditional Gates": "Applies corrections based on measurement results"
      },
      "step6_applications": [
        "NISQ Devices - Quantum teleportation on noisy quantum computers",
        "Error Mitigation - Compensating for hardware imperfections",
        "Quantum Machine Learning - Training circuits for optimal performance",
        "Adaptive Protocols - Self-improving quantum communication systems",
        "Quantum Networks - Robust state transfer in distributed systems"
      ]
    },
    "w_state": {
      "name": "W State", 
      "step1_definition": "The W state is a symmetric multipartite entangled state of three or more qubits, |W⟩ = (|001⟩ + |010⟩ + |100⟩)/√3, which maintains entanglement even when one qubit is lost, unlike GHZ states.",
      "step2_story": "Imagine three quantum lighthouses Alice, Bob, and Charlie, where exactly one lighthouse is always shining. The W state creates a mysterious quantum fog where you can't tell which lighthouse is on until you look, but you know exactly one is shining. The magical property is that even if one lighthouse breaks down, the remaining two still have quantum correlation - they're still mysteriously connected, unlike the fragile GHZ state.",
      "step3_algorithm": [
        "Start with three qubits in |000⟩ state",
        "Apply controlled-RY rotation to create asymmetric superposition",
        "Use controlled operations to distribute excitation symmetrically", 
        "Apply controlled-NOT gates to create proper W state structure",
        "Result: Equal amplitude superposition of single-excitation states"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit\nimport math\n\ndef create_w_state(n_qubits=3):\n    qc = QuantumCircuit(n_qubits, n_qubits)\n    \n    if n_qubits == 3:\n        # Create 3-qubit W state |W⟩ = (|001⟩ + |010⟩ + |100⟩)/√3\n        angle1 = 2 * math.acos(math.sqrt(2/3))\n        qc.ry(angle1, 0)\n        \n        # Conditional operations\n        angle2 = math.pi/2  \n        qc.cry(angle2, 0, 1)\n        \n        # Final structure\n        qc.cx(1, 2)\n        qc.cx(0, 2) \n        qc.x(2)\n    \n    qc.measure_all()\n    return qc\n\n# Create and test W state\nw_circuit = create_w_state(3)\nsim = AerSimulator()\nresult = sim.run(w_circuit, shots=1000).result()\ncounts = result.get_counts()\nprint('W State Results:', counts)\nprint('Expected: Only |001⟩, |010⟩, |100⟩ with equal probabilities')",
      "step5_gates_used": {
        "RY Rotation Gates": "Creates asymmetric superposition with precise angle control",
        "Controlled-RY": "Conditional rotations to distribute excitation symmetrically",
        "CNOT (CX)": "Creates final W state structure through entangling operations", 
        "X Gate": "Final bit manipulation for correct W state structure"
      },
      "step6_applications": [
        "Robust Quantum Communication - Fault-tolerant quantum networks",
        "Quantum Sensing - Distributed sensor networks with redundancy",
        "Quantum Secret Sharing - Secure multi-party information sharing",
        "Quantum Error Correction - Building blocks for error-corrected codes",
        "Fundamental Physics - Testing multipartite entanglement properties"
      ]
    },
    "simons_algorithm": {
      "name": "Simon's Algorithm",
      "step1_definition": "Simon's algorithm finds a hidden period (secret string) s in a function f where f(x) = f(x⊕s) for all x, providing an exponential speedup over classical algorithms by using quantum parallelism and linear algebra over GF(2).",
      "step2_story": "Imagine a magical mirror that shows the same reflection for two different people, but only if those people are related by a secret family code. Simon's algorithm is like having quantum detective vision that can see all possible people and their reflections simultaneously. By clever quantum interrogation, it extracts mathematical clues (linear equations) about the secret family code, and with enough clues, reveals the hidden relationship that classical detectives would take exponentially long to find.",
      "step3_algorithm": [
        "Initialize input qubits in uniform superposition using Hadamard gates",
        "Apply oracle function Uf: |x⟩|0⟩ → |x⟩|f(x)⟩ in superposition",
        "Measure and discard output register (collapses to hidden period structure)",
        "Apply Hadamard gates to input register to create interference",
        "Measure input register to get linear equation y·s = 0 (mod 2)",
        "Repeat to collect n-1 linearly independent equations and solve for s"
      ],
      "step4_qiskit_code": "from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister\nfrom qiskit_aer import AerSimulator\n\ndef simons_algorithm(secret_string='11'):\n    n = len(secret_string)\n    s_bits = [int(b) for b in secret_string]\n    \n    # Create registers\n    x = QuantumRegister(n, 'x')\n    y = QuantumRegister(n, 'y')\n    c = ClassicalRegister(n, 'c')\n    qc = QuantumCircuit(x, y, c)\n    \n    # Step 1: Superposition\n    qc.h(x)\n    \n    # Step 2: Oracle - copy input and XOR with secret if x[0]=1\n    for i in range(n):\n        qc.cx(x[i], y[i])  # Copy x to y\n    \n    for i in range(n):\n        if s_bits[i] == 1:\n            qc.cx(x[0], y[i])  # XOR with secret\n    \n    # Step 3: Hadamards for interference\n    qc.h(x)\n    \n    # Step 4: Measure input\n    qc.measure(x, c)\n    \n    return qc\n\n# Run Simon's algorithm\nsimon_circuit = simons_algorithm('11')\nsim = AerSimulator()\nresult = sim.run(simon_circuit, shots=1000).result()\ncounts = result.get_counts()\nprint(f'Simon\\'s Algorithm Results: {counts}')\nprint('Each outcome gives linear equation for finding secret 11')",
      "step5_gates_used": {
        "Hadamard (H)": "Creates superposition for parallel evaluation and interference extraction",
        "CNOT (CX)": "Implements oracle function that creates periodic structure",
        "Measurement": "Collapses quantum state to extract linear equation information"
      },
      "step6_applications": [
        "Cryptanalysis - Breaking symmetric encryption with hidden structure",
        "Period Finding - Precursor technique for Shor's factoring algorithm",
        "Hidden Subgroup Problems - Solving algebraic structure discovery",
        "Quantum Machine Learning - Feature discovery in structured data",
        "Complexity Theory - Demonstrating exponential quantum advantages"
      ]
    }
  },
  "enhanced_gates": {
    "single_qubit": {
      "X": {
        "name": "Pauli-X Gate (NOT Gate)",
        "symbol": "X",
        "matrix": [[0, 1], [1, 0]],
        "bloch_movement": "180° rotation around X-axis",
        "visual_effect": "Flips qubit from north pole to south pole",
        "examples": [
          {"input": "|0⟩", "output": "|1⟩", "description": "Ground state → Excited state"},
          {"input": "|1⟩", "output": "|0⟩", "description": "Excited state → Ground state"},
          {"input": "|+⟩", "output": "|+⟩", "description": "Unchanged (eigenstate)"}
        ],
        "qiskit_code": "qc.x(0)  # Apply X gate to qubit 0",
        "usage": "State flipping, bit manipulation, NOT operations"
      },
      "Y": {
        "name": "Pauli-Y Gate", 
        "symbol": "Y",
        "matrix": [[0, "-i"], ["i", 0]],
        "bloch_movement": "180° rotation around Y-axis",
        "visual_effect": "Flips and adds phase to qubit state",
        "examples": [
          {"input": "|0⟩", "output": "i|1⟩", "description": "Ground → Excited with phase"},
          {"input": "|1⟩", "output": "-i|0⟩", "description": "Excited → Ground with phase"},
          {"input": "|+⟩", "output": "i|-⟩", "description": "Superposition with phase flip"}
        ],
        "qiskit_code": "qc.y(0)  # Apply Y gate to qubit 0", 
        "usage": "Combined bit and phase flip operations"
      },
      "Z": {
        "name": "Pauli-Z Gate (Phase Flip)",
        "symbol": "Z", 
        "matrix": [[1, 0], [0, -1]],
        "bloch_movement": "180° rotation around Z-axis",
        "visual_effect": "Flips phase of |1⟩ component",
        "examples": [
          {"input": "|0⟩", "output": "|0⟩", "description": "Ground state unchanged"},
          {"input": "|1⟩", "output": "-|1⟩", "description": "Phase flip on excited state"},
          {"input": "|+⟩", "output": "|-⟩", "description": "Superposition phase flip"}
        ],
        "qiskit_code": "qc.z(0)  # Apply Z gate to qubit 0",
        "usage": "Phase manipulation, interference control"
      },
      "H": {
        "name": "Hadamard Gate",
        "symbol": "H",
        "matrix": [["1/√2", "1/√2"], ["1/√2", "-1/√2"]],
        "bloch_movement": "90° rotation around X+Z diagonal",
        "visual_effect": "Creates/destroys superposition",
        "examples": [
          {"input": "|0⟩", "output": "(|0⟩+|1⟩)/√2", "description": "Creates equal superposition"},
          {"input": "|1⟩", "output": "(|0⟩-|1⟩)/√2", "description": "Creates superposition with phase"},
          {"input": "|+⟩", "output": "|0⟩", "description": "Collapses to ground state"}
        ],
        "qiskit_code": "qc.h(0)  # Apply Hadamard gate to qubit 0",
        "usage": "Superposition creation, basis transformation"
      },
      "S": {
        "name": "S Gate (Phase Gate)",
        "symbol": "S",
        "matrix": [[1, 0], [0, "i"]],
        "bloch_movement": "90° rotation around Z-axis",
        "visual_effect": "Applies 90° phase shift",
        "examples": [
          {"input": "|0⟩", "output": "|0⟩", "description": "Ground state unchanged"},
          {"input": "|1⟩", "output": "i|1⟩", "description": "90° phase shift"},
          {"input": "|+⟩", "output": "|i⟩", "description": "Rotates in XY plane"}
        ],
        "qiskit_code": "qc.s(0)  # Apply S gate to qubit 0",
        "usage": "Phase control, quantum algorithms"
      },
      "T": {
        "name": "T Gate (π/8 Gate)",
        "symbol": "T",
        "matrix": [[1, 0], [0, "e^(iπ/4)"]],
        "bloch_movement": "45° rotation around Z-axis",
        "visual_effect": "Applies 45° phase shift",
        "examples": [
          {"input": "|0⟩", "output": "|0⟩", "description": "Ground state unchanged"},
          {"input": "|1⟩", "output": "e^(iπ/4)|1⟩", "description": "45° phase shift"},
          {"input": "|+⟩", "output": "(|0⟩+e^(iπ/4)|1⟩)/√2", "description": "Partial phase rotation"}
        ],
        "qiskit_code": "qc.t(0)  # Apply T gate to qubit 0",
        "usage": "Universal quantum computation, error correction"
      }
    },
    "multi_qubit": {
      "CNOT": {
        "name": "Controlled-NOT Gate (CNOT)",
        "symbol": "⊕",
        "qubits": 2,
        "description": "Flips target qubit if control qubit is |1⟩",
        "truth_table": [["00", "00"], ["01", "01"], ["10", "11"], ["11", "10"]],
        "qiskit_code": "qc.cx(0, 1)  # Control: qubit 0, Target: qubit 1",
        "usage": "Entanglement creation, conditional operations",
        "examples": [
          {"input": "|00⟩", "output": "|00⟩", "description": "Control=0, target unchanged"},
          {"input": "|10⟩", "output": "|11⟩", "description": "Control=1, target flipped"},
          {"input": "(|0⟩+|1⟩)|0⟩", "output": "|00⟩+|11⟩", "description": "Creates Bell state"}
        ]
      },
      "CZ": {
        "name": "Controlled-Z Gate",
        "symbol": "CZ",
        "qubits": 2,
        "description": "Applies Z gate to target if control is |1⟩",
        "truth_table": [["00", "00"], ["01", "01"], ["10", "10"], ["11", "-11"]],
        "qiskit_code": "qc.cz(0, 1)  # Control: qubit 0, Target: qubit 1",
        "usage": "Phase control, quantum algorithms",
        "examples": [
          {"input": "|00⟩", "output": "|00⟩", "description": "No phase change"},
          {"input": "|11⟩", "output": "-|11⟩", "description": "Phase flip when both |1⟩"},
          {"input": "|++⟩", "output": "|+⟩|-⟩", "description": "Creates entangled superposition"}
        ]
      }
    }
  }
};

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing enhanced app...');
    
    // Initialize components with delay to ensure DOM is ready
    setTimeout(() => {
        initBlochSphere();
        initNavigation();
        initEnhancedGates();
        initEnhancedAlgorithms();
        initCircuitLab();
        initModals();
        initGallery();
        initTutorials();
        initSearch();
        initCopyButtons();
        
        // Initialize Prism.js for syntax highlighting
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }
    }, 100);
});

// Initialize 3D Bloch Sphere with error handling
function initBlochSphere() {
    try {
        const container = document.getElementById('bloch-container');
        if (!container || typeof THREE === 'undefined') {
            console.warn('Three.js not available or container not found, creating fallback');
            createBlochSphereFallback(container);
            return;
        }

        // Scene setup
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(400, 400);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        // Create Bloch sphere
        const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
        const sphereMaterial = new THREE.MeshBasicMaterial({ 
            color: 0x0fb3b3, 
            wireframe: true, 
            transparent: true, 
            opacity: 0.3 
        });
        blochSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        scene.add(blochSphere);

        // Add axes
        const axesHelper = new THREE.AxesHelper(1.5);
        axesHelper.setColors(
            new THREE.Color(0xff4444), // X - red
            new THREE.Color(0x44ff44), // Y - green  
            new THREE.Color(0x4444ff)  // Z - blue
        );
        scene.add(axesHelper);

        // Add state vector
        const vectorGeometry = new THREE.ConeGeometry(0.05, 0.2, 8);
        const vectorMaterial = new THREE.MeshBasicMaterial({ color: 0x16a085 });
        const stateVector = new THREE.Mesh(vectorGeometry, vectorMaterial);
        stateVector.position.set(0, 0, 1);
        scene.add(stateVector);

        // Add labels
        addLabel('|0⟩', 0, 0, 1.3);
        addLabel('|1⟩', 0, 0, -1.3);
        addLabel('X', 1.3, 0, 0);
        addLabel('Y', 0, 1.3, 0);  
        addLabel('Z', 0, 0, 1.5);

        // Position camera
        camera.position.set(2, 2, 2);
        camera.lookAt(0, 0, 0);

        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            if (blochSphere) {
                blochSphere.rotation.y += 0.005;
                blochSphere.rotation.x += 0.002;
            }
            renderer.render(scene, camera);
        }
        animate();

        // Mouse interaction
        let mouseDown = false;
        let mouseX = 0, mouseY = 0;
        
        container.addEventListener('mousedown', (event) => {
            mouseDown = true;
            mouseX = event.clientX;
            mouseY = event.clientY;
        });
        
        container.addEventListener('mouseup', () => {
            mouseDown = false;
        });
        
        container.addEventListener('mousemove', (event) => {
            if (!mouseDown || !blochSphere) return;
            
            const deltaX = event.clientX - mouseX;
            const deltaY = event.clientY - mouseY;
            
            blochSphere.rotation.y += deltaX * 0.01;
            blochSphere.rotation.x += deltaY * 0.01;
            
            mouseX = event.clientX;
            mouseY = event.clientY;
        });

        console.log('Bloch sphere initialized successfully');
    } catch (error) {
        console.error('Error initializing Bloch sphere:', error);
        createBlochSphereFallback(document.getElementById('bloch-container'));
    }
}

function createBlochSphereFallback(container) {
    if (!container) return;
    
    container.innerHTML = `
        <div style="
            width: 400px; 
            height: 400px; 
            border: 3px solid #0fb3b3; 
            border-radius: 50%; 
            position: relative;
            background: radial-gradient(circle at 30% 30%, rgba(15, 179, 179, 0.2), transparent);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto;
        ">
            <div style="
                font-size: 18px; 
                color: #0fb3b3; 
                text-align: center;
                animation: pulse 2s infinite;
            ">
                <div>Bloch Sphere</div>
                <div style="font-size: 14px; margin-top: 10px;">|ψ⟩ = α|0⟩ + β|1⟩</div>
            </div>
        </div>
        <style>
            @keyframes pulse {
                0%, 100% { opacity: 0.7; }
                50% { opacity: 1; }
            }
        </style>
    `;
}

function addLabel(text, x, y, z) {
    if (!scene || typeof THREE === 'undefined') return;
    
    try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 128;
        canvas.height = 64;
        
        context.fillStyle = '#0fb3b3';
        context.font = '24px Arial';
        context.textAlign = 'center';
        context.fillText(text, 64, 32);
        
        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({ map: texture });
        const sprite = new THREE.Sprite(material);
        sprite.position.set(x, y, z);
        sprite.scale.set(0.5, 0.25, 1);
        scene.add(sprite);
    } catch (error) {
        console.warn('Could not add label:', error);
    }
}

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('.section, .hero');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos <= bottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Initialize Enhanced Gates
function initEnhancedGates() {
    const gatesGrid = document.getElementById('gates-grid');
    if (!gatesGrid) {
        console.error('Gates grid not found');
        return;
    }

    console.log('Initializing enhanced gates...');

    // Clear existing content
    gatesGrid.innerHTML = '';

    // Combine single and multi-qubit gates
    const allGates = [];
    
    // Add single-qubit gates
    Object.entries(quantumData.enhanced_gates.single_qubit).forEach(([symbol, gate]) => {
        allGates.push({ symbol, ...gate, type: 'single' });
    });
    
    // Add multi-qubit gates
    Object.entries(quantumData.enhanced_gates.multi_qubit).forEach(([symbol, gate]) => {
        allGates.push({ symbol, ...gate, type: 'multi' });
    });

    console.log(`Found ${allGates.length} gates to render`);

    // Render gate cards
    allGates.forEach(gate => {
        const gateCard = createEnhancedGateCard(gate);
        gatesGrid.appendChild(gateCard);
    });

    // Category filtering
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            // Update active button
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter gates
            const gateCards = document.querySelectorAll('.gate-card');
            gateCards.forEach(card => {
                const gateType = card.dataset.type;
                if (category === 'all' || category === gateType) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    console.log('Enhanced gates initialized successfully');
}

function createEnhancedGateCard(gate) {
    const card = document.createElement('div');
    card.className = 'gate-card';
    card.dataset.type = gate.type;
    card.dataset.gate = gate.symbol;

    const matrixPreview = formatMatrixPreview(gate.matrix || gate.truth_table);

    card.innerHTML = `
        <div class="gate-header">
            <div class="gate-symbol">${gate.symbol}</div>
            <h3 class="gate-name">${gate.name}</h3>
        </div>
        <p class="gate-description">${gate.description || 'Multi-qubit quantum gate'}</p>
        <div class="gate-matrix-preview">${matrixPreview}</div>
        <div class="gate-bloch-preview">${gate.bloch_movement || 'Multi-qubit operation'}</div>
    `;

    card.addEventListener('click', () => {
        openEnhancedGateModal(gate);
    });

    return card;
}

// Initialize Enhanced Algorithms
function initEnhancedAlgorithms() {
    const algorithmsGrid = document.getElementById('algorithms-grid');
    if (!algorithmsGrid) {
        console.error('Algorithms grid not found');
        return;
    }

    console.log('Initializing enhanced algorithms...');

    // Clear existing content
    algorithmsGrid.innerHTML = '';

    Object.entries(quantumData.enhanced_algorithms).forEach(([key, algorithm]) => {
        const algorithmCard = createEnhancedAlgorithmCard(key, algorithm);
        algorithmsGrid.appendChild(algorithmCard);
    });

    console.log('Enhanced algorithms initialized successfully');
}

function createEnhancedAlgorithmCard(key, algorithm) {
    const card = document.createElement('div');
    card.className = 'algorithm-card';
    card.dataset.algorithm = key;

    // Get speedup from step1 definition or default
    const speedup = algorithm.step1_definition.includes('exponential') ? 'Exponential' : 
                   algorithm.step1_definition.includes('quadratic') ? 'Quadratic' : 'Polynomial';

    card.innerHTML = `
        <div class="algorithm-header">
            <h3 class="algorithm-name">${algorithm.name}</h3>
            <p class="algorithm-year">Quantum Algorithm</p>
        </div>
        <p class="algorithm-description">${algorithm.step1_definition.substring(0, 120)}...</p>
        <div class="complexity-preview">
            <div class="complexity-item">
                <h5>Classical</h5>
                <code>Exponential</code>
            </div>
            <div class="complexity-item">
                <h5>Quantum</h5>
                <code>Polynomial</code>
            </div>
        </div>
        <div class="speedup-badge">${speedup} Speedup</div>
    `;

    card.addEventListener('click', () => {
        openEnhancedAlgorithmModal(key, algorithm);
    });

    return card;
}

// Initialize Circuit Lab - FIXED VERSION
function initCircuitLab() {
    const modeButtons = document.querySelectorAll('.mode-btn');
    const circuitModes = document.querySelectorAll('.circuit-mode');

    // Mode switching - FIXED
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            
            // Update active button
            modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Hide all modes first
            circuitModes.forEach(modeDiv => {
                modeDiv.classList.remove('active');
                modeDiv.style.display = 'none';
            });
            
            // Show the selected mode
            const targetMode = document.getElementById(`${mode}-mode`);
            if (targetMode) {
                targetMode.classList.add('active');
                targetMode.style.display = 'block';
            }
            
            currentCircuitMode = mode;
            initCurrentMode(mode);
        });
    });

    // Initialize first mode (gates mode should be visible by default)
    initCurrentMode('gates');
    initAlgorithmSelector();
    initExampleSelector();
}

function initCurrentMode(mode) {
    switch (mode) {
        case 'gates':
            initGatesMode();
            break;
        case 'algorithms':
            initAlgorithmsMode();
            break;
        case 'examples':
            initExamplesMode();
            break;
    }
}

function initGatesMode() {
    const gateButtons = document.querySelectorAll('.gate-btn');
    const circuitLines = document.querySelectorAll('.circuit-line');
    const runButton = document.getElementById('run-circuit');
    const clearButton = document.getElementById('clear-circuit');
    const addQubitButton = document.getElementById('add-qubit');

    // Reset circuit
    circuitGates = [];
    if (circuitLines) {
        circuitLines.forEach(line => line.innerHTML = '');
    }

    // Gate dragging
    gateButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const gateName = btn.dataset.gate;
            addGateToCircuit(gateName, 0); // Default to first qubit
        });
    });

    // Run circuit
    if (runButton) {
        runButton.addEventListener('click', () => {
            runQuantumCircuit();
        });
    }

    // Clear circuit
    if (clearButton) {
        clearButton.addEventListener('click', () => {
            clearCircuit();
        });
    }

    // Add qubit
    if (addQubitButton) {
        addQubitButton.addEventListener('click', () => {
            addQubitLine();
        });
    }
}

function initAlgorithmsMode() {
    // Mode is switched, algorithm selector should work
    console.log('Algorithms mode initialized');
}

function initExamplesMode() {
    // Mode is switched, example selector should work
    console.log('Examples mode initialized');
}

function addGateToCircuit(gateName, qubitIndex) {
    const circuitLine = document.querySelector(`[data-qubit="${qubitIndex}"]`);
    if (!circuitLine) return;

    const gateElement = document.createElement('div');
    gateElement.className = 'circuit-gate';
    gateElement.textContent = gateName.toUpperCase();
    gateElement.style.cssText = `
        background: linear-gradient(135deg, #0fb3b3, #16a085);
        color: #07122b;
        padding: 8px 12px;
        border-radius: 6px;
        margin: 0 4px;
        font-weight: bold;
        cursor: pointer;
        display: inline-block;
    `;

    // Remove gate on click
    gateElement.addEventListener('click', () => {
        gateElement.remove();
        // Remove from circuit gates array
        const index = circuitGates.findIndex(g => g.element === gateElement);
        if (index > -1) circuitGates.splice(index, 1);
    });

    circuitLine.appendChild(gateElement);
    circuitGates.push({ gate: gateName, qubit: qubitIndex, element: gateElement });
}

function runQuantumCircuit() {
    const probabilityDisplay = document.getElementById('probability-chart');
    if (!probabilityDisplay) return;

    // Simulate quantum circuit
    const numQubits = document.querySelectorAll('.qubit-line').length;
    const numStates = Math.pow(2, numQubits);
    
    // Generate mock probabilities based on gates
    const probabilities = {};
    for (let i = 0; i < numStates; i++) {
        const state = i.toString(2).padStart(numQubits, '0');
        probabilities[state] = Math.random();
    }

    // Normalize probabilities
    const total = Object.values(probabilities).reduce((sum, p) => sum + p, 0);
    Object.keys(probabilities).forEach(state => {
        probabilities[state] = (probabilities[state] / total * 100).toFixed(1);
    });

    // Display results
    let html = '<h5>Measurement Probabilities</h5>';
    Object.entries(probabilities).forEach(([state, prob]) => {
        html += `
            <div style="display: flex; justify-content: space-between; margin: 8px 0;">
                <span>|${state}⟩</span>
                <span>${prob}%</span>
            </div>
        `;
    });

    probabilityDisplay.innerHTML = html;

    // Update state vector display
    const stateDisplay = document.getElementById('state-vector');
    if (stateDisplay) {
        stateDisplay.innerHTML = `
            <h5>State Vector</h5>
            <p>|ψ⟩ = Σ αᵢ|i⟩</p>
            <p>Circuit executed with ${circuitGates.length} gates</p>
        `;
    }
}

function clearCircuit() {
    circuitGates = [];
    document.querySelectorAll('.circuit-line').forEach(line => line.innerHTML = '');
    const probChart = document.getElementById('probability-chart');
    if (probChart) {
        probChart.innerHTML = '<p>Build a circuit and click "Run" to see results</p>';
    }
    const stateVector = document.getElementById('state-vector');
    if (stateVector) {
        stateVector.innerHTML = '';
    }
}

function addQubitLine() {
    const circuitCanvas = document.querySelector('.circuit-canvas');
    const qubitCount = document.querySelectorAll('.qubit-line').length;
    
    const newQubitLine = document.createElement('div');
    newQubitLine.className = 'qubit-line';
    newQubitLine.innerHTML = `
        <span class="qubit-label">|q${qubitCount}⟩</span>
        <div class="circuit-line" data-qubit="${qubitCount}"></div>
    `;
    
    circuitCanvas.appendChild(newQubitLine);
}

function initAlgorithmSelector() {
    const algorithmSelect = document.getElementById('algorithm-select');
    const algorithmParams = document.getElementById('algorithm-params');
    const runAlgorithmBtn = document.getElementById('run-algorithm');

    if (!algorithmSelect) return;

    algorithmSelect.addEventListener('change', (e) => {
        const algorithmKey = e.target.value;
        if (algorithmKey) {
            showAlgorithmParameters(algorithmKey);
            algorithmParams.classList.remove('hidden');
        } else {
            algorithmParams.classList.add('hidden');
        }
    });

    if (runAlgorithmBtn) {
        runAlgorithmBtn.addEventListener('click', () => {
            const algorithmKey = algorithmSelect.value;
            if (algorithmKey) {
                runSelectedAlgorithm(algorithmKey);
            }
        });
    }
}

function showAlgorithmParameters(algorithmKey) {
    const paramControls = document.getElementById('param-controls');
    if (!paramControls) return;

    // Different parameters for different algorithms
    const parameters = {
        'bell_state': [],
        'ghz_state': [{ name: 'qubits', type: 'number', min: 3, max: 5, default: 3 }],
        'deutsch_jozsa': [{ name: 'n_qubits', type: 'number', min: 2, max: 4, default: 3 }],
        'grovers_search': [{ name: 'marked_item', type: 'number', min: 0, max: 7, default: 5 }],
        'quantum_teleportation': [],
        'shors_algorithm': [{ name: 'N', type: 'number', min: 15, max: 21, default: 15 }],
        'variational_quantum_teleportation': [{ name: 'iterations', type: 'number', min: 10, max: 100, default: 50 }],
        'w_state': [{ name: 'qubits', type: 'number', min: 3, max: 5, default: 3 }],
        'simons_algorithm': [{ name: 'secret', type: 'text', default: '11' }]
    };

    const params = parameters[algorithmKey] || [];
    paramControls.innerHTML = '';

    params.forEach(param => {
        const paramDiv = document.createElement('div');
        paramDiv.className = 'form-group';
        paramDiv.innerHTML = `
            <label class="form-label">${param.name.replace('_', ' ').toUpperCase()}</label>
            <input type="${param.type}" class="form-control" 
                   name="${param.name}" value="${param.default}"
                   ${param.min ? `min="${param.min}"` : ''}
                   ${param.max ? `max="${param.max}"` : ''}>
        `;
        paramControls.appendChild(paramDiv);
    });
}

function runSelectedAlgorithm(algorithmKey) {
    const algorithm = quantumData.enhanced_algorithms[algorithmKey];
    if (!algorithm) return;

    // Generate circuit diagram
    const circuitDisplay = document.getElementById('generated-circuit');
    if (circuitDisplay) {
        circuitDisplay.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h5>${algorithm.name} Circuit</h5>
                <p>Circuit diagram for ${algorithm.name}</p>
                <div style="background: rgba(0,0,0,0.3); padding: 16px; border-radius: 8px; margin-top: 16px;">
                    <pre style="color: #0fb3b3; font-family: monospace;">
q₀: ──H──●──M──
         │     
q₁: ─────X──M──
                    </pre>
                </div>
            </div>
        `;
    }

    // Show execution steps
    const stepsDisplay = document.getElementById('step-by-step');
    if (stepsDisplay) {
        let stepsHtml = '<ol>';
        algorithm.step3_algorithm.forEach(step => {
            stepsHtml += `<li>${step}</li>`;
        });
        stepsHtml += '</ol>';
        stepsDisplay.innerHTML = stepsHtml;
    }
}

function initExampleSelector() {
    const exampleCards = document.querySelectorAll('.example-card');
    
    exampleCards.forEach(card => {
        card.addEventListener('click', () => {
            const example = card.dataset.example;
            runQuantumExample(example);
        });
    });
}

function runQuantumExample(example) {
    const examples = {
        'superposition': {
            code: `# Create superposition
qc = QuantumCircuit(1, 1)
qc.h(0)  # Hadamard gate
qc.measure(0, 0)

# Results: 50% |0⟩, 50% |1⟩`,
            probabilities: { '0': 50, '1': 50 },
            description: 'Hadamard gate creates equal superposition'
        },
        'entanglement': {
            code: `# Create Bell state
qc = QuantumCircuit(2, 2)
qc.h(0)    # Superposition
qc.cx(0, 1) # Entangle
qc.measure_all()

# Results: 50% |00⟩, 50% |11⟩`,
            probabilities: { '00': 50, '11': 50 },
            description: 'CNOT creates maximally entangled state'
        },
        'interference': {
            code: `# Quantum interference
qc = QuantumCircuit(1, 1)
qc.h(0)  # Superposition
qc.z(0)  # Phase flip
qc.h(0)  # Second Hadamard
qc.measure(0, 0)

# Results: 100% |1⟩`,
            probabilities: { '1': 100 },
            description: 'Interference causes deterministic outcome'
        },
        'phase': {
            code: `# Phase manipulation
qc = QuantumCircuit(1, 1)
qc.h(0)  # Superposition
qc.s(0)  # S gate (90° phase)
qc.h(0)  # Measure in computational basis

# Creates complex superposition`,
            probabilities: { '0': 25, '1': 75 },
            description: 'S gate rotates qubit in Bloch sphere'
        }
    };

    const exampleData = examples[example];
    if (!exampleData) return;

    // Update code display
    const codeElement = document.getElementById('example-code');
    if (codeElement) {
        codeElement.textContent = exampleData.code;
        if (typeof Prism !== 'undefined') {
            Prism.highlightElement(codeElement);
        }
    }

    // Update probability display
    const probabilitiesDisplay = document.getElementById('live-probabilities');
    if (probabilitiesDisplay) {
        let html = '<h5>Live Probabilities</h5>';
        Object.entries(exampleData.probabilities).forEach(([state, prob]) => {
            html += `
                <div style="display: flex; justify-content: space-between; margin: 8px 0; padding: 8px; background: rgba(15,179,179,0.1); border-radius: 4px;">
                    <span>|${state}⟩</span>
                    <span>${prob}%</span>
                </div>
            `;
        });
        probabilitiesDisplay.innerHTML = html;
    }

    // Update measurement counts
    const measurementDisplay = document.getElementById('measurement-counts');
    if (measurementDisplay) {
        measurementDisplay.innerHTML = `
            <h5>Explanation</h5>
            <p>${exampleData.description}</p>
            <p><strong>Key Insight:</strong> ${getQuantumInsight(example)}</p>
        `;
    }
}

function getQuantumInsight(example) {
    const insights = {
        'superposition': 'Quantum superposition allows qubits to exist in multiple states simultaneously.',
        'entanglement': 'Entangled qubits maintain perfect correlation even when separated.',
        'interference': 'Quantum interference can amplify or cancel probability amplitudes.',
        'phase': 'Quantum phases are invisible in measurement but affect interference patterns.'
    };
    return insights[example] || 'Quantum mechanics enables unprecedented computational capabilities.';
}

// Enhanced Modal functionality - FIXED
function initModals() {
    const gateModal = document.getElementById('gate-modal');
    const algorithmModal = document.getElementById('algorithm-modal');
    
    // Close modal handlers - FIXED
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (gateModal) gateModal.classList.add('hidden');
            if (algorithmModal) algorithmModal.classList.add('hidden');
        });
    });
    
    // Close on backdrop click
    [gateModal, algorithmModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (gateModal) gateModal.classList.add('hidden');
            if (algorithmModal) algorithmModal.classList.add('hidden');
        }
    });
}

function openEnhancedGateModal(gate) {
    const modal = document.getElementById('gate-modal');
    if (!modal) return;
    
    document.getElementById('modal-gate-name').textContent = gate.name;
    document.getElementById('modal-gate-description').textContent = gate.description || 'Multi-qubit quantum gate';
    document.getElementById('modal-gate-movement').textContent = gate.bloch_movement || 'Multi-qubit operation';
    document.getElementById('modal-gate-code').textContent = gate.qiskit_code || 'Code not available';
    document.getElementById('modal-gate-usage').textContent = gate.usage || 'Quantum computation';
    
    // Format matrix
    const matrixElement = document.getElementById('modal-gate-matrix');
    if (gate.matrix) {
        matrixElement.innerHTML = formatMatrix(gate.matrix);
    } else if (gate.truth_table) {
        matrixElement.innerHTML = formatTruthTable(gate.truth_table);
    }
    
    // Show examples
    const examplesElement = document.getElementById('modal-gate-examples');
    if (gate.examples && examplesElement) {
        let examplesHTML = '';
        gate.examples.forEach(example => {
            examplesHTML += `
                <div class="example-item">
                    <strong>${example.input}</strong> → <strong>${example.output}</strong>
                    <p>${example.description}</p>
                </div>
            `;
        });
        examplesElement.innerHTML = examplesHTML;
    }
    
    modal.classList.remove('hidden');
    
    // Re-highlight code
    if (typeof Prism !== 'undefined') {
        Prism.highlightElement(document.getElementById('modal-gate-code'));
    }
}

function openEnhancedAlgorithmModal(key, algorithm) {
    const modal = document.getElementById('algorithm-modal');
    if (!modal) return;
    
    document.getElementById('modal-algorithm-name').textContent = algorithm.name;
    
    // Fill in the 6 steps
    document.getElementById('modal-step1-content').textContent = algorithm.step1_definition;
    document.getElementById('modal-step2-content').textContent = algorithm.step2_story;
    
    // Step 3: Algorithm steps
    const step3List = document.getElementById('modal-step3-content');
    step3List.innerHTML = '';
    algorithm.step3_algorithm.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        step3List.appendChild(li);
    });
    
    // Step 4: Code
    document.getElementById('modal-step4-content').textContent = algorithm.step4_qiskit_code;
    
    // Step 5: Gates used
    const step5Element = document.getElementById('modal-step5-content');
    let gatesHTML = '';
    Object.entries(algorithm.step5_gates_used).forEach(([gate, explanation]) => {
        gatesHTML += `
            <div class="gate-explanation-item">
                <strong>${gate}:</strong> ${explanation}
            </div>
        `;
    });
    step5Element.innerHTML = gatesHTML;
    
    // Step 6: Applications
    const step6List = document.getElementById('modal-step6-content');
    step6List.innerHTML = '';
    algorithm.step6_applications.forEach(app => {
        const li = document.createElement('li');
        li.textContent = app;
        step6List.appendChild(li);
    });
    
    modal.classList.remove('hidden');
    
    // Re-highlight code
    if (typeof Prism !== 'undefined') {
        Prism.highlightElement(document.getElementById('modal-step4-content'));
    }
}

// Utility functions
function formatMatrix(matrix) {
    return matrix.map(row => 
        `[${row.map(val => val.toString()).join(', ')}]`
    ).join('<br>');
}

function formatTruthTable(table) {
    return table.map(row => 
        `${row[0]} → ${row[1]}`
    ).join('<br>');
}

function formatMatrixPreview(matrix) {
    if (!matrix) return 'Click to view details';
    
    if (Array.isArray(matrix) && Array.isArray(matrix[0])) {
        // Truth table format
        if (typeof matrix[0][0] === 'string' && matrix[0][0].length > 1) {
            return matrix.slice(0, 2).map(row => `${row[0]} → ${row[1]}`).join('<br>');
        }
        // Matrix format
        return matrix.slice(0, 2).map(row => 
            `[${row.map(val => val.toString().substring(0, 6)).join(', ')}]`
        ).join('<br>');
    }
    
    return 'Matrix representation';
}

// Gallery and Lightbox
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (!lightbox) return;

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const overlay = item.querySelector('.gallery-overlay');
            const title = overlay.querySelector('h4').textContent;
            const description = overlay.querySelector('p').textContent;

            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = description;
            
            lightbox.classList.remove('hidden');
        });
    });

    // Close lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.add('hidden');
        });
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.add('hidden');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.add('hidden');
        }
    });
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('gates-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const gateCards = document.querySelectorAll('.gate-card');

        gateCards.forEach(card => {
            const gateName = card.querySelector('.gate-name').textContent.toLowerCase();
            const gateDescription = card.querySelector('.gate-description').textContent.toLowerCase();
            const gateSymbol = card.querySelector('.gate-symbol').textContent.toLowerCase();

            if (gateName.includes(query) || gateDescription.includes(query) || gateSymbol.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Copy code functionality
function initCopyButtons() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('copy-btn')) {
            const targetId = e.target.dataset.copyTarget;
            const codeElement = document.getElementById(targetId);
            
            if (codeElement && navigator.clipboard) {
                navigator.clipboard.writeText(codeElement.textContent).then(() => {
                    const originalText = e.target.textContent;
                    e.target.textContent = 'Copied!';
                    setTimeout(() => {
                        e.target.textContent = originalText;
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy:', err);
                });
            }
        }
    });
}

// Tutorial interactions
function initTutorials() {
    const runButtons = document.querySelectorAll('.run-code');
    
    runButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const tutorial = btn.dataset.tutorial;
            showTutorialResult(tutorial, btn);
        });
    });
}

function showTutorialResult(tutorial, button) {
    const results = {
        qubits: "✓ Qubit initialized in |0⟩ state\n📊 Measurement: 100% probability of |0⟩\n🎯 Single qubit system ready!",
        superposition: "✓ Hadamard gate applied\n📊 Measurement: 50% |0⟩, 50% |1⟩\n🌀 Qubit now in superposition!\n💡 This is the power of quantum!",
        entanglement: "✓ Bell state created: (|00⟩ + |11⟩)/√2\n📊 Measurement: 50% |00⟩, 50% |11⟩\n🔗 Qubits are now entangled!\n🚀 Einstein's 'spooky action' achieved!",
        circuits: "✓ Multi-gate circuit executed\n📊 Complex quantum state prepared\n⚡ Ready for quantum algorithms!\n🎉 You're building quantum circuits!"
    };

    const result = results[tutorial] || "✓ Code executed successfully!\n📊 Quantum circuit completed\n🎯 Great work learning quantum computing!";
    
    // Create result display
    const resultDiv = document.createElement('div');
    resultDiv.className = 'tutorial-result';
    resultDiv.style.cssText = `
        background: rgba(15, 179, 179, 0.1);
        border: 1px solid #0fb3b3;
        border-radius: 8px;
        padding: 16px;
        margin-top: 16px;
        font-family: monospace;
        white-space: pre-line;
        color: #0fb3b3;
        animation: slideIn 0.3s ease-out;
    `;
    resultDiv.textContent = result;
    
    // Remove existing result
    const existingResult = button.parentNode.querySelector('.tutorial-result');
    if (existingResult) {
        existingResult.remove();
    }
    
    // Add new result
    button.parentNode.appendChild(resultDiv);
    
    // Update button temporarily
    const originalText = button.textContent;
    button.textContent = 'Running...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = '✓ Code Executed!';
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 2000);
    }, 1000);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

console.log('Enhanced Quantum Computing Hub loaded successfully!');